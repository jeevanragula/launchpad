# Documentation index

Start here, depending on what you are changing.

| Document | Use it for |
| --- | --- |
| [Project README](../README.md) | Product scope, local setup, Firebase configuration and current limitations |
| [Content authoring guide](../content/README.md) | Canonical JSON/data layout, adding curriculum and reasoning content, validation |
| [Grade 6 exam research](grade6-exam-research.md) | Competition syllabus references and Grade 6 topic synthesis |
| [Grades 7–12 research](grade7-12-research.md) | NCERT/CBSE transition notes, subject catalogues and exam pathways |
| [Grade 7 video resources](grade7-video-resources.md) | Source pages and editorial policy for linked Grade 7 YouTube videos |
| [Content quality audit](content-quality-audit-2026-12-08.json) | Snapshot of Grade 6 topic coverage, automated integrity checks and editorial risks |

## Source-of-truth rules

- Application code and UI live in `app/` and `components/`.
- Canonical learning content lives in `content/`.
- `public/` contains generated runtime catalogues and static assets. Regenerate it with `npm run build:content`; do not hand-edit generated catalogues.
- The generator and validators in `scripts/` define the executable content pipeline.
- Research documents explain the sources and limitations behind catalogue entries. They do not override the canonical data or current official organiser/board notices.

## Current scope at a glance

- Grades 6 and 7 use the same board → grade → subject → topic source structure. Grade 6 remains the primary full learning experience; Grade 7 now has original topic learning guides and chapter video links for core subjects.
- Grades 8–12 have curriculum discovery and exam-pathway catalogues, not complete lesson libraries.
- NCERT/CBSE is the first populated board; Telangana State Board, ICSE/ISC and Cambridge IGCSE remain expansion targets until verified content is added.
- The published logical reasoning bank currently targets Grade 6 (approximately ages 10–12).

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
