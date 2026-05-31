# ODAMARI Project

ODAMARI is a web application where users can see a joke randomly displayed on the page.

## Web client (React)

The frontend lives in [`web-client/`](web-client/) (Vite + React + TypeScript).

### Local (without Docker)

```bash
cd web-client
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:5173

### Docker Compose (dev server with hot reload)

```bash
docker compose up web-client
```

Open http://localhost:5173. The mock API (`swagger-api`) is expected at http://localhost:8003 — start it with `docker compose up swagger-api` or `docker compose up`.

### Tests

On the host:

```bash
cd web-client && npm run test:run
```

Inside Docker (after `web-client` is running, or run a one-off install if `vitest` is missing):

```bash
docker compose exec web-client npm run test:run
```

### Production image (static build + nginx)

```bash
docker build -f web-client/Dockerfile --build-arg VITE_API_URL=http://localhost:8003 -t odamari-web-client ./web-client
docker run -p 8080:80 odamari-web-client
```

## Mermaid icons in Markdown

Architecture diagrams use Iconify icons as `pack:icon-name` (for example `mdi:account`). The Markdown preview extension registers **mdi** and **logos** automatically. Extra packs (Font Awesome, Lucide) are listed in [`docs/mermaid/icon-packs.json`](docs/mermaid/icon-packs.json) and loaded via [`docs/mermaid/register-icon-packs.js`](docs/mermaid/register-icon-packs.js) when your preview host supports `mermaid.registerIconPacks` (for example Markdown Preview Enhanced). See [Registering icon packs in Mermaid](https://mermaid.ai/open-source/config/icons.html).
