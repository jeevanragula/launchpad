# Repository structure

## Top-level layout

```text
launchpad/
├── app/                 # Next.js routes, layout and global styles
├── components/          # Product UI components
├── content/             # Canonical curriculum and learning data
│   ├── boards/
│   ├── curricula/
│   ├── exams/
│   ├── mappings/
│   ├── reasoning/
│   └── schemas/
├── docs/                # Maintainer docs, research, audits and archive
├── scripts/             # Content generation and validation
├── public/              # Generated at build time; not committed
├── .env.example
├── firestore.rules
├── netlify.toml
├── next.config.ts
└── package.json
```

## Ownership boundaries

| Area | Owns | Should not contain |
| --- | --- | --- |
| `app/` | Routes, layouts, page-level orchestration and global styling | Canonical curriculum JSON or reusable domain data |
| `components/` | Reusable UI and product components | Build-time content source files |
| `content/` | Board registry, grade manifests, subject/topic data, resource metadata, exam pathways, mappings, reasoning banks and schemas | Generated runtime catalogues or React components |
| `scripts/` | Deterministic generation and validation from canonical content | Hand-maintained copies of content |
| `public/` | Generated JSON/JS catalogues and static assets consumed by the browser | Authoritative source data |
| `docs/` | Architecture, authoring rules, research, audits and retired prototypes | Runtime data consumed by the app |

## Canonical data flow

```text
content/**/*.json
      │
      ▼
scripts/build-content.mjs
      │
      ├── public/grade-curricula.json
      ├── public/grade-exams-7-12.json
      ├── public/topic-exam-map-7-12.json
      ├── public/data.js
      ├── public/exams.json
      ├── public/topic-exam-map.json
      ├── public/resources.json
      ├── public/enrichment-practice.json
      ├── public/curriculum-gaps.json
      ├── public/textbooks.json
      ├── public/popular-exam-topics.json
      └── public/reasoning/**
```

The generator is the authoritative description of generated filenames. Structured lessons are copied from `content/lessons/` to `public/lessons/` as part of the same deterministic build. Do not create or edit generated files manually. `npm run dev`, `npm run build` and `npm run validate:content` run the content generator first.

## Content layout

The canonical subject layer is consistent: board → grade manifest → one JSON file per subject → topic records.

- Grade 6 has four core subject files. Its supporting resources, mappings, enrichment, curriculum gaps, popular topics and exam catalogue are legacy companion folders nested under `content/curricula/ncert/grade-06/`.
- Grade 7 has ten separate subject files and 80 topic guides. Grades 8–12 also use one manifest and separate subject files.
- Grade 7–12 topic/exam mappings are under `content/mappings/grade-XX/`.
- Grade 7–12 exam pathways and the 2026–27 calendar are under `content/exams/india/grade-07-12/`.
- Grade 6 and Grade 7 reasoning banks are under `content/reasoning/ncert/`.

The subject/manifest layer is aligned, but the Grade 6 companion-data paths are not yet normalized with Grades 7–12. This is intentional legacy compatibility: `scripts/build-content.mjs` and `scripts/validate-content.mjs` read those exact Grade 6 paths.

## Folder-structure review

The current layout is small and understandable for the current scope. The main inconsistency is not arbitrary file clutter; it is the historical Grade 6 companion-data layout versus the newer Grade 7–12 top-level mappings/exam layout.

Recommended future cleanup, as a dedicated change:
1. Move Grade 6 topic/exam mappings to `content/mappings/grade-06/`.
2. Move Grade 6 exam catalogue to a shared `content/exams/india/grade-06/` or a clearly documented grade-range catalogue.
3. Decide whether Grade 6 resource/enrichment/gap catalogues should stay grade-scoped or adopt the same cross-grade resource convention.
4. Update generator paths, validator paths, generated runtime contracts and UI references atomically.
5. Remove old paths only after a clean local validation and build.

Do not do a partial move: duplicated canonical files would create two sources of truth and stale paths could silently produce incomplete runtime data.

## Maintenance rules

- Keep one canonical file per subject and grade; avoid duplicating topic data in docs or generated outputs.
- Keep IDs stable and use manifests for discovery rather than hard-coded filename lists in UI code.
- Update manifest counts and `curricula/ncert/index.json` together when subject counts change.
- Keep exam pathways separate from dated calendar events where the schema permits.
- Keep reasoning separate from Mathematics because it is a cross-curricular strand.
- Keep source/review status next to external links.
- Add a schema and validator rule when a new content type becomes canonical.
- Treat `docs/archive/` as historical material; archived HTML must not be confused with an active Next.js route.

## Local verification

```bash
npm install
npm run validate:content
npm run typecheck
npm run build
```

GitHub Actions are intentionally not dispatched in the current workflow.
