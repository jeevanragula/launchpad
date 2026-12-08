# Documentation index

Start here based on the type of change.

| Document | Purpose |
| --- | --- |
| [Project README](../README.md) | Product scope, local setup, Firebase configuration and limitations |
| [Spec-driven development](spec-driven-development.md) | Required workflow for capturing, specifying, implementing and accepting changes |
| [Specification index](specs/README.md) | Active/completed specs and reusable templates |
| [Project backlog](backlog/README.md) | Prioritised work register and candidate follow-ups |
| [Product and engineering decisions](project/decisions.md) | Accepted cross-project decisions and rationale |
| [Repository structure](repository-structure.md) | Top-level architecture, folder ownership, generated files and known layout debt |
| [Content authoring guide](../content/README.md) | Canonical JSON layout, adding curriculum/reasoning content and validation |
| [Grade 6 exam research](grade6-exam-research.md) | Competition syllabus references and Grade 6 topic synthesis |
| [Grades 7–12 research](grade7-12-research.md) | NCERT/CBSE transition, subject catalogues and exam pathways |
| [Grade 7 video resources](grade7-video-resources.md) | Source directories, linked videos and editorial policy |
| [Grade 6–7 alignment audit](grade-6-7-alignment-audit.md) | Grade structure, learning resources, reasoning, mappings and calendar |
| [Grade 6 content-quality snapshot](content-quality-audit-2026-12-08.json) | Historical 8 December audit snapshot of Grade 6 coverage and editorial risks |

## Source-of-truth rules

- Product routes/layout/styles live in `app/`; reusable product UI lives in `components/`.
- Canonical curriculum, resource, mapping, exam and reasoning data lives in `content/`.
- `scripts/` contains the content generator and validators. The scripts define which canonical files are read and which runtime files are produced.
- `public/` is generated at build time and is not currently committed. Do not edit generated catalogues by hand.
- `docs/specs/` contains durable feature requirements and acceptance criteria. `docs/backlog/` tracks prioritised outcomes. `docs/project/decisions.md` records accepted cross-project choices.
- `docs/archive/` contains the retired standalone Olympiad HTML prototype for historical reference. The active calendar is sourced from canonical JSON and rendered in the application.
- Research documents explain source decisions and limitations; canonical JSON and current official organiser/board notices take precedence.

## Current scope

- Grade 6: four core subjects, a mature but editorial learning outline, companion resources/mappings and a published reasoning bank.
- Grade 7: ten subjects, 80 topic guides, chapter relationships for Mathematics/Science/Social Science/Physical Education, Khan Academy links where declared, YouTube discovery/direct references, a published reasoning bank and a 41-event organiser-sourced calendar.
- Grades 8–12: curriculum discovery and exam-pathway catalogues, not full lesson libraries.
- NCERT/CBSE is the first populated board. Telangana State Board, ICSE/ISC and Cambridge IGCSE are expansion targets, not claims of complete coverage.

Grade 7 optional curricular areas are listed separately. Their presence does not imply every school offers every subject. Hindi/Sanskrit chapter inventories and some direct-video recommendations remain subject to editorial/source review.

## Local review workflow

```bash
npm install
npm run validate:content
npm run typecheck
npm run build
```

GitHub Actions are intentionally not part of the current workflow. Do not dispatch or enable workflows as part of documentation/content changes.

## Editorial and specification maintenance

For every substantial change, create or update a spec before implementation. Keep acceptance criteria and validation evidence current. At completion, reconcile the spec, backlog, decision log and relevant docs. See [Spec-driven development](spec-driven-development.md).

When a change affects coverage, verification status, source claims or product limitations, update the relevant audit/research document and this index if public scope changes. Keep annual exam dates, fees and eligibility time-sensitive; verify them against current organiser notices before presenting them as current.
