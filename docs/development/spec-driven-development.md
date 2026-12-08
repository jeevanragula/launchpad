# Spec-driven development

## Purpose

This document defines how Launchpad work is proposed, specified, implemented, validated and accepted. The repository is the durable source of truth for project requirements and decisions; chat conversations are working sessions, not the system of record.

Every meaningful feature, content initiative, architecture change or cross-cutting refactor must have a written specification before implementation. Small typo fixes and clearly mechanical maintenance may use a lightweight change note instead.

## Non-negotiable working agreements

1. **Write it down first.** Record the problem, intended outcome, scope and acceptance criteria in a spec before coding.
2. **One source of truth.** Requirements and decisions live in this repository. Do not rely on chat history, issue descriptions or undocumented assumptions.
3. **Explicit status.** Mark work as proposed, ready, in progress, blocked, in review or done. A discussion is not approval.
4. **Testable acceptance criteria.** Criteria must describe observable outcomes, not vague goals such as "works well".
5. **Traceability.** Link each implementation task and validation result to its spec ID.
6. **Update as reality changes.** If implementation reveals a requirement change, update the spec and decision log before proceeding.
7. **No silent scope expansion.** Record out-of-scope ideas in the backlog rather than slipping them into the current task.
8. **Evidence before done.** A feature is not complete merely because code was written. Record validation, known gaps and acceptance status.
9. **Keep changes reviewable.** Prefer small, cohesive commits and modular content. Avoid unrelated refactors bundled with feature work.
10. **Preserve project operating constraints.** Push directly to `main` when asked; do not create PRs unless explicitly requested. Do not run or dispatch GitHub Actions. Run appropriate local checks and report any checks that could not be run.

## What requires a spec?

| Change type | Required record |
| --- | --- |
| New user-facing feature or major UX change | Full feature spec |
| Learning experience, pedagogy, assessment or progress model | Full feature spec |
| New curriculum, grade, board or subject content programme | Content spec |
| New external data source, video provider or integration | Integration/data spec |
| Architecture, schema, auth, persistence or deployment change | Technical design spec |
| Cross-grade consistency or large-scale refactor | Migration/refactor spec |
| Small bug fix or copy correction | Lightweight change note with reproduction/expected result and validation |

When uncertain, create a spec. A short spec is better than an undocumented assumption.

## Repository layout

```text
docs/
  development/spec-driven-development.md # This process
  product/
    product-vision.md            # Durable product direction and principles
    decisions.md                 # Accepted decisions and rationale
  specs/
    README.md                    # Spec index and lifecycle
    templates/
      feature-spec.md            # Copy for new specifications
    active/                      # Proposed, ready, in-progress and blocked specs
    completed/                   # Accepted and completed specs
  backlog/
    README.md                    # Prioritised cross-project work register
```

Keep specs in Markdown. Keep canonical curriculum and assessment data in `content/`, not in specs. A spec describes what and why; source code and canonical data implement it.

## Specification lifecycle

```text
Idea → Proposed → Ready → In progress → Validated → Accepted → Completed
                    ↘ Blocked / Rework ↗
```

- **Proposed:** Problem and expected outcome are recorded; details may be incomplete.
- **Ready:** Scope, requirements, acceptance criteria, dependencies and validation plan are clear.
- **In progress:** Implementation has started and tasks are tracked in the spec.
- **Validated:** Required checks have run and evidence is recorded.
- **Accepted:** Acceptance criteria have been reviewed and met, or exceptions are explicitly accepted.
- **Completed:** Documentation, backlog and implementation status are reconciled.
- **Blocked:** A dependency or unresolved decision prevents progress. State the blocker and owner/action.
- **Rework:** Validation or acceptance found a gap; record it and return to implementation.

Do not mark a spec Ready while critical questions remain unresolved. Do not mark it Completed if acceptance criteria are unchecked.

## Required spec sections

Every full spec must cover:

- ID, title, status, owner, created/updated dates and priority
- Context/problem and evidence
- Goals and measurable success outcomes
- User/persona and primary journey
- Scope and explicit non-goals
- Functional requirements with stable IDs
- Non-functional requirements where relevant (accessibility, privacy, security, performance, reliability)
- UX/content/data/architecture considerations as applicable
- Acceptance criteria, written as observable checks
- Dependencies, risks and open questions
- Implementation tasks, preferably small and ordered
- Validation plan and actual evidence
- Decision history and links to related specs/commits

Use `docs/specs/templates/feature-spec.md` as the starting point. Tailor it to the work; do not fill sections with meaningless boilerplate.

## Workflow for every change

### 1. Capture

- Identify the user problem, not just the requested solution.
- Search existing docs, specs, backlog and code to avoid duplicate or conflicting work.
- Record the request and its source/context.
- Add it to the backlog if it is not ready to implement.

### 2. Specify

- Create a spec under `docs/specs/active/` using a stable ID such as `LP-LEARN-001`.
- Define in-scope and out-of-scope behaviour.
- Make assumptions visible and list open questions.
- Define acceptance criteria and validation before implementation.
- Link relevant content schemas, architecture docs and research.

### 3. Review readiness

Before coding, verify:
- The problem and target learner/user are clear.
- Requirements are unambiguous and internally consistent.
- Existing behaviour and compatibility constraints are understood.
- Data ownership and source-of-truth paths are identified.
- Privacy, child safety, accessibility and security have been considered where relevant.
- Acceptance criteria can be tested.
- Dependencies and rollout/migration needs are understood.

### 4. Plan and implement

- Break the spec into ordered, independently verifiable tasks.
- Inspect existing patterns and reuse them before adding dependencies or abstractions.
- Keep content separate from UI and use canonical files under `content/`.
- Keep grade/board/subject data modular and IDs stable.
- Update the spec when scope or decisions change.
- Do not fabricate sources, exam dates, video verification or curriculum alignment.

### 5. Validate

Run checks appropriate to the change. For normal application/content changes, the repository baseline is:

```bash
npm install
npm run validate:content
npm run typecheck
npm run build
```

For focused changes, run the narrowest relevant checks as well as the baseline when practical. For content changes, inspect generated output and representative UI rendering. For external links, verify destination, relevance and status; distinguish discovery links from reviewed/verified resources.

Do not run GitHub Actions. If a check cannot run, state why and mark it not run rather than implying success.

### 6. Accept and close

- Walk through every acceptance criterion.
- Record pass/fail/not-run with evidence.
- Record known limitations and follow-up backlog items.
- Update relevant docs, indexes, manifests and source-of-truth references.
- Move the spec to `docs/specs/completed/` only after acceptance.
- Update the backlog and decision log.
- Commit with the spec ID in the message, e.g. `feat(learning): implement guided topic lesson [LP-LEARN-001]`.

## Requirements and acceptance criteria style

Use stable requirement IDs: `FR-01`, `NFR-01`, `AC-01`, `TASK-01`.

Good acceptance criterion:
- `AC-03: Given a learner submits an incorrect answer, when feedback is shown, then the learner sees a step-by-step explanation and can retry without losing prior progress.`

Weak acceptance criterion:
- "The practice experience should be good."

For learning content, acceptance criteria should address correctness, age/grade suitability, clear explanations, answer validation, skill coverage, source provenance and English-medium delivery where applicable. For learning experiences, include learner outcomes and observable usability checks, not just page presence.

## Decision management

Record accepted cross-project decisions in `docs/product/decisions.md`. A decision record includes date, status, context, decision, rationale, consequences and links to relevant specs.

- Accepted decisions are normative until superseded.
- Proposals are not binding.
- Revisit a decision by adding a superseding record; do not silently rewrite history.
- If a chat discussion changes project direction, update the relevant spec/decision record in the same work session.

## Backlog management

Use `docs/backlog/README.md` as the cross-project index. Each item has an ID, priority, status, outcome, dependency and spec link. Keep detailed requirements in specs, not in the backlog.

Priority definitions:
- **P0:** Required for the next usable/reliable release or blocks core learning outcomes.
- **P1:** High-value improvement after P0; materially improves quality, safety or usability.
- **P2:** Valuable but not required for the next milestone.
- **P3:** Exploratory, optional or long-term.

Priority is not approval. Items marked Proposed need a spec/readiness review before implementation.

## Chat-to-repository rule

At the end of a substantive planning conversation, convert outcomes into repository changes:
- Requirements → update/create a spec.
- Accepted product/architecture choices → decision log.
- New work not ready → backlog.
- Implementation progress → spec task/status/evidence.
- Rejected ideas or changed direction → record the reason when it affects existing plans.

If the user says "implement", first check whether a suitable Ready spec exists. If not, create or update one, resolve critical gaps, then implement. Never assume an old chat is a current approved requirement without checking the repo.

## Definition of done

A change is done only when all applicable items are true:

- [ ] A spec or lightweight change record exists and is linked.
- [ ] Scope and non-goals were respected.
- [ ] Acceptance criteria are met or exceptions are documented and accepted.
- [ ] Content, code, schemas and generated outputs are consistent.
- [ ] Relevant validation ran and evidence is recorded.
- [ ] Security, privacy, accessibility and child-safety implications were considered.
- [ ] User-facing and maintainer docs are updated.
- [ ] Backlog and decision records are reconciled.
- [ ] Commit references the spec ID.
- [ ] GitHub Actions were not run or dispatched.
