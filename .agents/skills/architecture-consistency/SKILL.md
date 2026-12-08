---
name: architecture-consistency
description: Use when changing Launchpad application architecture, folder layout, schemas, content generators, validators, data flow, persistence, authentication, deployment or shared UI contracts.
---

# Architecture consistency review

Read `AGENTS.md`, the architecture docs and the relevant technical spec. Trace the complete read/write path before changing a contract.

## Before changing

- Identify the canonical source, all producers, generated artefacts, runtime consumers, validators and documentation references.
- Search the repository for every use of the affected path, field, ID or API.
- Inspect current conventions and prefer the smallest change that preserves them.
- Check compatibility for existing grades, boards, users and persisted progress.
- Identify security/privacy and child-safety implications.
- Add migration/rollback steps when persisted data or canonical paths change.

## Data and folder invariants

- One authoritative source for each data domain; no duplicated canonical copies.
- `content/` is authored data, `scripts/` transforms/validates it, `public/` is generated output, and app code consumes the generated/runtime contract.
- Grade manifests and index counts must agree.
- Grade 6 companion data has legacy nested paths; migrate only as one coordinated change across generators, validators, UI consumers, docs and tests.
- Schemas, validators, sample data, runtime types and consumers must change together.
- Keep UI presentation separate from canonical curriculum content.
- Avoid adding dependencies or new architectural layers without a concrete need and documented trade-off.

## Validation

Run focused tests plus the relevant repository baseline: `npm run validate:content`, `npm run typecheck`, `npm run build`. Inspect generated artefacts and representative UI. Check for stale paths and broken internal links after moves.

## Delivery

Document architecture decisions in `docs/product/decisions.md` when accepted. Update `docs/architecture/repository-structure.md`, relevant specs and backlog. Record compatibility and migration evidence. Do not run GitHub Actions.
