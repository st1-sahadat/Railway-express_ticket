# Repository Guide

Two independent npm apps. There is no root `package.json` or workspace — install and run commands from inside each package directory.

| Path   | Stack                                                       |
| ------ | ----------------------------------------------------------- |
| `api/` | Express 5 + MongoDB driver, TypeScript ESM, listens on 5000 |
| `web/` | Next.js 16 App Router, React 19, Tailwind 4, shadcn/ui      |

## Commands

`api/` (run from `api/`):

- `npm run typecheck` — the only working verification step.
- `npm run dev` — **broken as written**: the script calls `tsx`, which is not a dependency. Use `npx tsx watch src/server.ts` or add `tsx` as a devDependency first.
- `npm run build` / `npm start` — **broken**: `tsc - p tsconfig.build.json` has a bad flag, `tsconfig.build.json` does not exist, and the base tsconfig is `noEmit`. There is no `dist/` output. Don't rely on a build step.
- No tests: `npm test` is a placeholder that exits 1.

`web/` (run from `web/`):

- `npm run dev` / `npm run build` / `npm run start`
- `npm run lint` — bare `eslint` with flat config in `eslint.config.mjs`
- `npm run typecheck` — `tsc --noEmit`
- `npm run format` — Prettier; normalizes to **no semicolons, double quotes, LF**, with Tailwind class sorting
- No test setup.

## API conventions

- ESM + `module: nodenext`. Relative imports **must keep the `.ts` extension** (`import x from "./x.ts"`); `rewriteRelativeImportExtensions` handles the build.
- `erasableSyntaxOnly` is on: no `enum`, `namespace`, or constructor parameter properties.
- Layer pattern per feature: `*.route.ts` → `*.controller.ts` → `*.service.ts` → `*.model.ts`, mounted in `src/routes/index.ts`.
- Route prefixes are non-obvious: `/api/v1/trainRouter`, `/api/v1/paymentRouter`, `/api/v1/availabilityRouter`. Follow the existing names rather than assuming `/trains`.
- `payment/` lives at `src/payment/`, not under `src/modules/` like `train/`. Keep new features under `src/modules/` unless deliberately matching payment.
- Mongo setup is in `src/config/db.ts`: reads `DB_USER`/`DB_PASSWORD` from `api/.env`, hardcodes the cluster hosts, and uses database `railwayDB` (collections `trains`, `payments`). `server.ts` only connects inside the `app.listen` callback, so the server starts even when the DB is unreachable; collection handles are bound at import time.
- `api/.env` is **committed** (it holds DB credentials). Don't print its values or add new secrets to tracked files.

## Web conventions

- Next.js 16.4.6 differs from older Next versions. Read the bundled docs at `web/node_modules/next/dist/docs/` before changing routing, config, or caching behavior.
- `web/AGENTS.md` contains a `next dev`-managed block (see `node_modules/next/dist/server/lib/generate-agent-files.js`) plus a user-authored homepage build brief below it. Leave both intact; `web/CLAUDE.md` only imports this file.
- The homepage brief names `src/app`, `src/components`, `src/data`, `src/types`, but there is no `web/src` here. Create those directories at the `web/` root instead (`app/`, `components/`, `data/`, `types/`) so the `@/*` alias keeps resolving. The brief also says to install `lucide-react` and add no UI libraries — `lucide-react`, shadcn, and Base UI are already dependencies; don't add or remove packages for it.
- `@/*` maps to `web/*`.
- `cn` is re-exported from the npm package `cn` in `lib/utils.ts` — not from `clsx`/`tailwind-merge`.
- shadcn is configured for the `base-nova` style with `@base-ui/react` primitives (not Radix). Add components with `npx shadcn@latest add <name>`.

## Repo gotchas

- `web/.next/` (including dev caches) is **tracked in git**: both package `.gitignore` files ignore only `node_modules`. Running `next dev`/`next build` rewrites tracked files, and `web` typecheck writes an unignored `tsconfig.tsbuildinfo`. Never `git add -A`; stage only source files and don't commit `.next` changes.
- No CI workflows, no pre-commit hooks, no API lint/format config.
