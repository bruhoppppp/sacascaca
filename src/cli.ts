import * as readline from "node:readline";

const INGRESS_URL = process.env.RESTATE_INGRESS_URL ?? "http://localhost:8080";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function printHelp() {
  console.log(`
Restate CLI Terminal
====================
Commands:
  greet <name>     Call the Greeter service with the given name
  status           Check if the Restate ingress is reachable
  help             Show this help message
  exit / quit      Exit the terminal

Environment:
  RESTATE_INGRESS_URL  Ingress URL (default: http://localhost:8080)
`);
}

async function callGreeter(name: string): Promise<void> {
  const url = `${INGRESS_URL}/Greeter/greet`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error(`Error (${res.status}): ${text}`);
      return;
    }
    const data = await res.json();
    console.log("Response:", JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(
      "Failed to reach Restate ingress:",
      err instanceof Error ? err.message : err
    );
  }
}

async function checkStatus(): Promise<void> {
  try {
    const res = await fetch(`${INGRESS_URL}/restate/health`, {
      method: "GET",
    });
    if (res.ok) {
      console.log(`Restate ingress at ${INGRESS_URL} is healthy`);
    } else {
      console.log(`Restate ingress responded with status ${res.status}`);
    }
  } catch (err) {
    console.error(
      `Cannot reach Restate ingress at ${INGRESS_URL}:`,
      err instanceof Error ? err.message : err
    );
  }
}

function prompt() {
  rl.question("restate> ", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      prompt();
      return;
    }

    const [command, ...args] = trimmed.split(/\s+/);

    switch (command.toLowerCase()) {
      case "greet": {
        const name = args.join(" ") || "World";
        await callGreeter(name);
        break;
      }
      case "status":
        await checkStatus();
        break;
      case "help":
        printHelp();
        break;
      case "exit":
      case "quit":
        console.log("Bye!");
        rl.close();
        process.exit(0);
        break;
      default:
        console.log(`Unknown command: ${command}. Type "help" for usage.`);
    }

    prompt();
  });
}

console.log(`Restate CLI Terminal (ingress: ${INGRESS_URL})`);
console.log('Type "help" for available commands.\n');
prompt();
