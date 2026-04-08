# shareclaw public

This repository holds the public-facing `shareclaw` product shell. It is intentionally scoped to externally shareable product copy, UI scaffolding, and public implementation notes.

Private research, unpublished strategy, and internal evaluation material do not belong in this repo.

## Workspace

- `apps/web`: the public Next.js App Router frontend that renders the product shell.
- `packages/content`: the planned public content boundary for roadmap snapshots, preview data, and FAQ copy. It is documented now and will be added in a later task.

## Commands

- `pnpm dev`: start the public web app.
- `pnpm lint`: run the web lint check.
- `pnpm test`: run the current workspace test command.
- `pnpm test:e2e`: run the current workspace end-to-end command.
