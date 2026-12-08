---
name: spec-driven-workflow
description: Use for any substantial Launchpad feature, bug fix with cross-cutting impact, architecture change, content programme, or work that needs requirements, acceptance criteria, decisions, implementation tasks and validation evidence.
---

# Spec-driven workflow

1. Read `AGENTS.md` and `docs/development/spec-driven-development.md`.
2. Inspect `docs/specs/README.md`, the backlog and decision log before creating anything.
3. Search for an existing spec by ID, title and workstream. Update it rather than creating a duplicate.
4. If no suitable spec exists, assign the next stable `LP-<WORKSTREAM>-###` ID and copy `docs/specs/templates/feature-spec.md`.
5. Capture the user problem, target user, goals, scope/non-goals, requirements, testable acceptance criteria, dependencies, risks, open questions and validation plan.
6. Keep unresolved decisions explicit. Do not mark a spec Ready while critical questions remain.
7. Update the spec status and implementation checklist as work progresses. Record requirement changes before silently changing behaviour.
8. Update the backlog and accepted decision log when scope, priority or project direction changes.
9. Implement only the agreed scope. Link commits and validation evidence from the spec.
10. Close only after reviewing every acceptance criterion. Move to `completed/`, reconcile indexes and backlog, and record known gaps.

## Quality bar

- Acceptance criteria describe observable outcomes and include negative/error cases where relevant.
- Requirements have stable IDs (`FR-##`, `NFR-##`, `AC-##`, `TASK-##`).
- A proposal is not an accepted decision; chat discussion is not repository approval.
- Never claim tests or review steps ran if they did not.
- Direct-to-main is preferred when requested; never run GitHub Actions.
