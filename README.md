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

## 🖥️ Running as a 24/7 Service

You can run the Restate service as a standalone long-running process instead of deploying to Vercel.

### Quick Start (Development)

```bash
npm install
npm run server:dev
```

### Build & Run (Production)

```bash
npm run server:build
npm run server:start
```

The service listens on port `9080` by default. Set the `PORT` environment variable to change it.

### Docker

Build and run the service in a container:

```bash
docker build -t restate-greeter .
docker run -p 9080:9080 restate-greeter
```

Or use `docker-compose` to run both the Restate server and your service together:

```bash
docker compose up -d
```

This starts:
- **Restate server** on ports `8080` (ingress) and `9070` (admin)
- **Greeter service** on port `9080`

Then register the service with Restate:
```bash
curl -X POST http://localhost:9070/deployments -H 'content-type: application/json' \
  -d '{"uri": "http://greeter-service:9080"}'
```

### systemd (Linux Service)

To run as a systemd service on a Linux server:

```bash
# Build the project
npm run server:build

# Copy files to /opt/restate-service
sudo mkdir -p /opt/restate-service
sudo cp -r dist node_modules package.json /opt/restate-service/

# Create a service user
sudo useradd -r -s /bin/false restate

# Install the service
sudo cp restate-service.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now restate-service
```

Check the service status:
```bash
sudo systemctl status restate-service
sudo journalctl -u restate-service -f
```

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
