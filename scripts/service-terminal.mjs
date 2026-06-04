import { execFileSync, spawn } from "node:child_process";
import { createInterface } from "node:readline";

const isWindows = process.platform === "win32";
const npmCmd = isWindows ? "npm.cmd" : "npm";
const npxCmd = isWindows ? "npx.cmd" : "npx";

const nextScript = getArgValue("--next") ?? "dev";
const serviceUrl = process.env.RESTATE_SERVICE_URL ?? "http://localhost:3000/restate";
const skipRegister = process.argv.includes("--no-register");
const restartDelayMs = Number(process.env.SERVICE_RESTART_DELAY_MS ?? 2000);
const runLocalRestate = process.platform !== "win32" && !process.argv.includes("--next-only");

let shuttingDown = false;
const managedProcesses = [
  ...(runLocalRestate ? [manageProcess("restate", npxCmd, ["-y", "@restatedev/restate-server"])] : []),
  manageProcess("next", npmCmd, ["run", nextScript]),
];

if (!runLocalRestate) {
  console.warn(
    "[restate] local restate-server is not started by this runner on Windows; use WSL, Docker, or Restate Cloud for Restate.",
  );
}

for (const managed of managedProcesses) {
  managed.start();
}

if (!skipRegister && runLocalRestate) {
  registerLocalDeployment().catch((error) => {
    console.error(`[register] ${error instanceof Error ? error.message : String(error)}`);
  });
}

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    shuttingDown = true;
    for (const managed of managedProcesses) {
      managed.stop();
    }
    setTimeout(() => process.exit(0), 500);
  });
}

function getArgValue(name) {
  const prefix = `${name}=`;
  return process.argv.find((arg) => arg.startsWith(prefix))?.slice(prefix.length);
}

function manageProcess(name, command, args) {
  let child;

  const start = () => {
    child = spawn(command, args, {
      env: process.env,
      shell: isWindows,
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
    });

    pipeOutput(name, child.stdout, process.stdout);
    pipeOutput(name, child.stderr, process.stderr);

    child.on("exit", (code, signal) => {
      if (shuttingDown) {
        return;
      }

      const reason = signal ?? `exit ${code ?? 0}`;
      console.error(`[${name}] stopped (${reason}); restarting in ${restartDelayMs}ms`);
      setTimeout(start, restartDelayMs);
    });
  };

  const stop = () => {
    if (!child || child.killed) {
      return;
    }

    if (isWindows && child.pid) {
      execFileSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
      return;
    }

    child.kill("SIGTERM");
  };

  return { start, stop };
}

function pipeOutput(name, stream, target) {
  const reader = createInterface({ input: stream });
  reader.on("line", (line) => {
    target.write(`[${name}] ${line}\n`);
  });
}

async function registerLocalDeployment() {
  await wait(4000);

  for (let attempt = 1; attempt <= 30; attempt += 1) {
    const code = await runOnce("register", npxCmd, [
      "-y",
      "@restatedev/restate",
      "dep",
      "add",
      "--use-http1.1",
      serviceUrl,
    ]);

    if (code === 0) {
      console.log(`[register] connected ${serviceUrl} to the local Restate server`);
      return;
    }

    console.error(`[register] attempt ${attempt}/30 failed; retrying`);
    await wait(2000);
  }

  console.error(`[register] unable to register automatically; run: npx @restatedev/restate dep add --use-http1.1 ${serviceUrl}`);
}

function runOnce(name, command, args) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      env: process.env,
      shell: isWindows,
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
    });

    pipeOutput(name, child.stdout, process.stdout);
    pipeOutput(name, child.stderr, process.stderr);

    child.on("exit", (code) => resolve(code ?? 0));
    child.on("error", () => resolve(1));
  });
}

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
