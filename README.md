# shareclaw public

This repository is the public-facing product shell for `shareclaw`. It is
intentionally limited to externally shareable UI, public copy, and public
implementation docs.

Private research, unpublished strategy, and internal evaluation material do not
belong in this repo.

## Workspace

- `apps/web`: public Next.js App Router frontend.
- `packages/content`: public content boundary for roadmap snapshots, preview
  listings, boundary copy, and FAQ data.
- `docs/`: implementation-facing docs and contracts for public contributors.

## Local setup

```bash
pnpm install
```

## Run commands

```bash
pnpm dev
pnpm lint
pnpm test
pnpm test:e2e
pnpm --filter web build
```

## Privacy and boundary guardrails

- Only publish content intended for external users.
- Keep private analysis and internal strategic reasoning out of this repository.
- Route all public copy through the shared content contract.

See:

- `docs/content-contract.md`
- `docs/superpowers/specs/2026-04-08-shareclaw-public-product-shell-design.md`
- `docs/superpowers/plans/2026-04-08-shareclaw-public-shell-bootstrap.md`
