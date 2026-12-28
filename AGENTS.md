# Agent notes

- The site is one static page: TanStack Start prerenders it to `dist/client`. There is no server at runtime, so don't add server functions or server routes.
- Content lives in `src/components/` (`about-section.tsx`, `projects-section.tsx`). There is no blog, CMS or database.
- `src/lib/story-graph.ts` computes the project path SVG from measured card positions.
- `src/components/places-route.tsx` and `places-geography.ts` are a hidden map, kept on purpose.
- `src/routeTree.gen.ts` is generated; don't edit it.
