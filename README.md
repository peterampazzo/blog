# peterampazzo.com

My personal website, live at [peterampazzo.com](https://peterampazzo.com).

A single prerendered page built with TanStack Start, React and Tailwind CSS.

## Development

Needs Node 24 (`nvm use`) and pnpm.

```sh
pnpm install
pnpm dev
```

| Command          | What it does                 |
| ---------------- | ---------------------------- |
| `pnpm lint`      | ESLint and Prettier checks   |
| `pnpm format`    | Format with Prettier         |
| `pnpm typecheck` | TypeScript                   |
| `pnpm test`      | Vitest                       |
| `pnpm build`     | Static site in `dist/client` |

CI runs lint, typecheck, tests and build on every pull request. Netlify deploys `main`.

`pnpm build` also writes `dist/client/_headers`, which sets the Content-Security-Policy on Netlify. The other security headers are in `netlify.toml`.
