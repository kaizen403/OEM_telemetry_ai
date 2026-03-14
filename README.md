# OEM Telemetry AI

Agentic AI workflow and data intelligence solutions for OEM telemetry devices.

## Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 16, React 19, Tailwind CSS 4, TypeScript |
| Backend | Express, LangChain, LangGraph |
| Auth | Better Auth |
| Database | Convex |
| Tooling | pnpm workspaces, Biome |

## Structure

```
fe/   → Next.js frontend
be/   → Express + LangChain backend
```

## Getting Started

**Prerequisites:** Node.js 20+, pnpm 10+

```bash
# install dependencies
pnpm install

# start frontend (localhost:3000)
pnpm --filter oem-telemetry-frontend dev

# start backend (localhost:3001)
pnpm --filter oem-telemetry-backend dev
```

## Scripts

### Frontend (`fe/`)

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Production build |
| `pnpm lint` | Lint with Biome |
| `pnpm format` | Format with Biome |

### Backend (`be/`)

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start server |
| `pnpm start` | Start server (production) |

## License

ISC
