# Documentation index

Start here, depending on what you are changing.

| Document | Use it for |
| --- | --- |
| [Project README](../README.md) | Product scope, local setup, Firebase configuration and current limitations |
| [Content authoring guide](../content/README.md) | Canonical JSON/data layout, adding curriculum and reasoning content, validation |
| [Grade 6 exam research](grade6-exam-research.md) | Competition syllabus references and Grade 6 topic synthesis |
| [Grades 7–12 research](grade7-12-research.md) | NCERT/CBSE transition notes, subject catalogues and exam pathways |
| [Grade 7 video resources](grade7-video-resources.md) | Source pages and editorial policy for linked Grade 7 YouTube videos |
| [Grade 6–7 alignment and content-quality audit](grade-6-7-alignment-audit.md) | Structural comparison, resource coverage and remaining Grade 7 content-quality gaps |
| [Content quality audit](content-quality-audit-2026-12-08.json) | Snapshot of Grade 6 topic coverage, automated integrity checks and editorial risks |

## Source-of-truth rules

- Application code and UI live in `app/` and `components/`.
- Canonical learning content lives in `content/`.
- `public/` contains generated runtime catalogues and static assets. Regenerate it with `npm run build:content`; do not hand-edit generated catalogues.
- The generator and validators in `scripts/` define the executable content pipeline.
- The old root-level `olympiads.html` was a standalone prototype, not a Next.js route; it is retained under `docs/archive/` for reference. Grade 7–12 pathways and the source-reviewed 2026–27 calendar are now generated from canonical JSON and surfaced in the in-app Exams & Olympiads view.
- Research documents explain the sources and limitations behind catalogue entries. They do not override the canonical data or current official organiser/board notices.

## Current scope at a glance

- Grades 6 and 7 use the same board → grade → subject → topic source structure. Grade 6 remains the more mature learning experience; Grade 7 has 80 subject-specific topic guides across ten subjects, chapter mappings for Mathematics/Science/Social Science/Physical Education, Khan Academy course links where relevant, YouTube discovery, its own reasoning bank and an integrated 2026–27 competition calendar. Hindi/Sanskrit chapter inventories and direct video coverage for several subjects remain intentionally incomplete until reliable sources are verified.
- Grades 8–12 have curriculum discovery and exam-pathway catalogues, not complete lesson libraries.
- NCERT/CBSE is the first populated board; Telangana State Board, ICSE/ISC and Cambridge IGCSE remain expansion targets until verified content is added.
- Published logical reasoning banks cover NCERT Grades 6 and 7. Grade 7 is a new original question set and still needs classroom/editorial review.

## Local review workflow

```bash
npm install
npm run validate:content
npm run typecheck
npm run build
```

GitHub Actions are intentionally paused/not used in the current workflow. Validate locally; do not dispatch or enable workflows as part of documentation or content changes.

## Editorial maintenance

When a change affects coverage, verification status, source claims or product limitations, update the relevant research/audit document and the README if the public-facing scope changes. Keep annual exam dates, fees and eligibility explicitly time-sensitive and verify them against the organiser's current notice before presenting them as current.
