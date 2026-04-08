# Public Content Contract

This document defines what content is allowed in the public repository and
what must remain outside it.

## Purpose

`shareclaw` uses a public-facing product shell. The repository should only
contain content that is explicitly intended for external audiences.

## Allowed Content Surface

Public content belongs in `packages/content` and may include:

- Public roadmap snapshots (`Now`, `Next`, `Later`)
- Public preview listings and labels
- Public boundary copy (what the product does and does not promise)
- Public FAQ entries

## Disallowed Content

Do not put any of the following in this repository:

- Private repository analysis
- Internal strategy notes or unpublished priorities
- Internal risk write-ups that are not approved for public sharing
- Any content copied from `sharelife-private` implementation internals
- Placeholder copy that implies unavailable capabilities as already shipped

## Authoring Rules

1. Public copy must be final-facing language, not internal reasoning notes.
2. Content should be validated before render by the shared loaders in
   `packages/content/src/loaders.ts`.
3. If a decision is still internal, keep it in local research docs and publish
   only an approved public snapshot.

## Sync Boundary

Local research mirrors should consume public snapshots from this contract, not
the other way around. The public repository is an output surface, not a staging
area for private analysis.
