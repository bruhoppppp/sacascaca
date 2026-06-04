# 🚀 Restate + Vercel Template

Welcome to the **Restate TypeScript + Vercel** template! ✨

## 🏁 Getting Started

### Prerequisites
- 📦 Node runtime installed
- 🔧 npm or yarn package manager
- 🌐 Vercel account (for deployment)

## 🛠️ Local Development

Install dependencies:
```bash
npm install
```

Run the whole local stack in one terminal:
```bash
npm run service
```

This starts both:
- the local Restate server (`npx @restatedev/restate-server`)
- the Next.js service (`npm run dev`)

The runner also registers `http://localhost:3000/restate` with the local Restate server and restarts either process if it stops. Keep this terminal open to keep the service available locally.

On Windows, run this command from WSL, Docker, or a Linux/macOS host for the local Restate server. The Restate npm server package does not ship a Windows binary, so the runner starts Next.js only on native Windows and prints a Restate setup warning.

Launch the local Restate server:
```bash
npx @restatedev/restate-server
```

Start Next.js locally:
```bash
npm run dev
```

Connect your local service to Restate:
```bash
npx @restatedev/restate dep add --use-http1.1 http://localhost:3000/restate
```

Iterate! 🔧

## 24/7 Service Options

### Terminal mode

Use this when you want the service running from a machine you control:
```bash
npm run service
```

Terminal mode is only 24/7 while that machine and terminal stay online. For a production-like terminal runner:
```bash
npm run build
npm run service:prod
```

Set `RESTATE_SERVICE_URL` if the service is not on `http://localhost:3000/restate`:
```bash
RESTATE_SERVICE_URL=http://localhost:3000/restate npm run service
```

PowerShell:
```powershell
$env:RESTATE_SERVICE_URL = "http://localhost:3000/restate"; npm run service
```

### Hosted mode

Use Vercel + Restate Cloud for an actual always-on hosted service. Vercel serves the `/restate` endpoint, and the GitHub Actions workflow in this repo registers each promoted Vercel deployment with Restate Cloud.

## 🚀 Deploy

### 📦 On Restate Cloud

This template includes a GitHub Actions workflow setup for automated deployment. To set up:

* Create the project importing this repository: https://vercel.com/new
* Disable [Vercel Authentication](https://vercel.com/docs/security/deployment-protection/methods-to-protect-deployments/vercel-authentication) for the project.
![Screenshot of Vercel authentication](https://raw.githubusercontent.com/restatedev/docs-restate/refs/heads/main/docs/img/services/deploy/vercel-disable-authentication.png)
* Add the following to **Github Actions repository secrets**:
  - `RESTATE_ADMIN_URL`: The Admin URL. You can find it in [Developers > Admin URL](https://cloud.restate.dev/to/developers/integration#admin)
  - `RESTATE_AUTH_TOKEN`: Your Restate Cloud auth token. To get one, go to [Developers > API Keys > Create API Key](https://cloud.restate.dev?createApiKey=true&createApiKeyDescription=deployment-key&createApiKeyRole=rst:role::AdminAccess), and make sure to select **Admin** for role
<img src="https://raw.githubusercontent.com/restatedev/docs-restate/refs/heads/main/docs/img/services/deploy/deployment-token.png" style="width:50%;height:50%;" />

Once the repo is set up, **just push to the main branch**, Vercel will deploy and promote the `main` branch, and the action configured in [deploy.yml](.github/workflows/deploy.yml) will automatically register the deployment to Restate.

### 🔧 Manual Deployment

You can also deploy manually by following the [Restate + Vercel documentation](https://docs.restate.dev/services/deploy/vercel).

## 🎮 Test Your Service

Once deployed, you can test your service using the [Restate Playground](https://cloud.restate.dev/to/overview?servicePlayground=Greeter#/operations/greet).

## 🎯 Next Steps

- 🔐 Secure your endpoint as shown in your [Restate Cloud Dashboard > Developers > Security](https://cloud.restate.dev/to/developers/integration#security)
- 📖 Explore the [Restate documentation](https://docs.restate.dev)
- 🔍 Check out more [examples and tutorials](https://github.com/restatedev/examples)
- 💬 Join the [Restate Discord community](https://discord.restate.dev)

Happy building! 🎉

## Using AI coding tools

If you use Claude Code or Codex, then the Restate plugin will automatically be installed. For Cursor, consult the [skills repo README](https://github.com/restatedev/skills).

Plugin repo: https://github.com/restatedev/skills/tree/main
