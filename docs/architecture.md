# Technical architecture

Nuxt 4 renders Vue 3 and TypeScript. The Tailwind v4 Vite plugin compiles utilities and theme tokens from `app/assets/css/main.css`. Named imports from `@lucide/vue` supply icons. Fontsource provides Inter locally.

- `app/app.vue` contains the skip link, header, main landmark, and footer.
- `app/pages/index.vue` composes the homepage, supplies metadata, and renders contact links.
- `app/components/` contains the responsive header, introduction, expertise, experience, projects, shared GitHub link, and footer.
- `app/content/portfolio.ts` contains typed records and contact details.
- `public/` serves optimized JPEG portraits, the favicon, and retained public assets. The original assets and project data in `src/` are outside Nuxt's application directory.

The generated HTML includes the page content and metadata. The header uses NuxtLink for page navigation without scroll tracking. The copyright year is computed at render time. Regenerate static HTML for a new year.

`vercel.json` selects a static build with `npm run generate` and output directory `.output/public`. No application server or runtime secrets are required. The canonical and Open Graph URLs use the existing production domain.

## Project catalog

The `/approach` page uses stable stage IDs in `app/content/approach.ts`. Each entry in `app/content/process.ts` associates a stage with artifact descriptions and a public project slug. Each artifact links to its project detail page. Obtain approval before adding any client files or images.

Set `repository` in `app/content/projects/independent.ts` to a verified public GitHub repository URL to enable the link only in the project detail header. Omit this field when the source is unavailable.

The public catalog in `app/content/projects/index.ts` combines four typed collections. Category-specific fields describe delivery phases, consulting scope, product contributions, and independent features. A numeric `featured` rank sets homepage order. The optional `related` field holds confirmed project IDs. Omit unsupported fields to hide their sections.

The catalog renders every entry in static HTML. After hydration, the route query controls the filter and browser history. Nuxt explicitly prerenders each public slug from the same catalog in `nuxt.config.ts`. The detail page selects the relevant sections and raises a 404 for unknown slugs. Homepage and project metadata share `usePortfolioMeta`.

The `visibility` field distinguishes public records from anonymized summaries. Confidential data stays outside the application dependency graph. Consulting entries prohibit the client field at the type level. The local-only name index maps anonymous slugs to supplied identities. Local builds and clean checkouts work without this index.
