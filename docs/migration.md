# Repository assessment and migration plan

The starting point on `main` was a Vue CLI app at `e0318ab` with Vue 3, Vuetify, Vue Router, JavaScript, and a browser-rendered project archive. The old README described npm serve, build, and lint. The initial nine local changes differed only in line endings. A local Git stash named “Before redesign/v2 — original local changes” preserves that snapshot.

## Phase 1

1. Create `redesign/v2` and retain the 21 original independent records in `src/data/projects.js` with their assets and IDs. The old module uses webpack image imports. Keep it outside the Nuxt runtime.
2. Replace the CLI entry point, Vuetify, router, and build configuration with Nuxt and typed content. Implement the homepage with anchors for available sections.
3. Use responsive JPEGs from Rory’s supplied `Document.jpg` portrait. The original `avatar.png` remains in the legacy assets. The five old project JPEGs have identical checksums and show a design mockup. The category SVGs are placeholders. Use text-led project summaries.
4. Check TypeScript, production compilation, static generation, keyboard interaction, responsive behavior, and the generated HTML. The Nuxt Vite builder currently emits a CSS source map deprecation warning.
5. Review the homepage locally. Check that Email Me and the contact address open the same email destination.

## Catalog migration

The Nuxt catalog restores all 21 independent detail paths using the original IDs. The independent filter covers 18 confirmed freelance projects. Other Projects contains Weather Application, PHP Starter Template and Portfolio Website. The legacy source and images remain intact for comparison. The typed collection keeps each title, technology classification, and stack. Public summaries and feature lists condense overlapping descriptions. Private working names and placeholder images stay outside the application.

Seven enterprise records include separate visitor systems for PDNC and Kemenkeu. The vessel modernization proposal is anonymous. Project+ combines product design and delivery in one enterprise case study. The old product URL redirects to the Project Management System. Eight consulting records use anonymous descriptions and retain their original slugs. The client mapping stays in the ignored local index. No public data imports private sources.

The DGOS filter reorganizes 19 existing records into four domains. The eight detailed studies in `app/content/projects/dgos.ts` distinguish delivery, design, proposals and audit support. Public artifact descriptions in `app/content/projects/evidence.ts` are referenced by ID in the seven stages of How I Work. Confirm scope and permissions before adding public assets or associating a product with a client.

## Verification

After generation, check that `.output/public/projects/` contains the catalog and 41 unique detail directories, including every original independent ID. Check HTML, payloads, filenames, and bundled scripts for private identifiers. Verify the five category counts (7, 8, 5, 18, 3), browser back navigation, direct filter links, role disclosures, and the mobile selector. Confirm the seven featured links and inspect layouts at 320px, tablet width, and desktop width.


## Product case study

The visibel.ai case study and process examples use public summaries only. Keep the draft register in the ignored local file `.private/visibel.ts`. Never import it into the site or build. After separate approval, author a public record in `app/content/artifacts.ts` with the same ID and only cleared fields. Each preview and download requires its own approval. Check generated output for filenames, private identifiers and links before sharing.
