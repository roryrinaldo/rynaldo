# Rory Rinaldo portfolio

The static Nuxt portfolio includes a homepage, a filterable catalog, and 41 project detail pages. Use Node.js 24.15+ on the 24.x line or Node.js 26+ and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Nuxt. Edit the profile in [portfolio.ts](app/content/portfolio.ts) and published work in [the catalog](app/content/projects/index.ts).

| Command | Result |
| --- | --- |
| `npm run typecheck` | Check Vue and TypeScript |
| `npm run build` | Build the Nuxt production application |
| `npm run generate` | Prerender the static site into `.output/public` |

The two build commands share an output directory. Run generation last for static hosting. See the [project overview](docs/overview.md), [design system](docs/design-system.md), [technical architecture](docs/architecture.md), and [migration plan](docs/migration.md).
