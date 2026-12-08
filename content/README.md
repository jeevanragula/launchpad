# Content authoring guide

This directory is the canonical source for Launchpad's structured learning content. Follow the repository-wide rules in [AGENTS.md](../AGENTS.md) and the [curriculum authoring skill](../.agents/skills/curriculum-content-authoring/SKILL.md) when changing canonical data. Files generated under `public/` are build output; edit canonical files under `content/`, never generated catalogues.

## Content layout

```text
content/
├── README.md
├── boards/
│   └── registry.json
├── schemas/
│   ├── curriculum.schema.json
│   ├── exam.schema.json
│   ├── reasoning-bank.schema.json
│   └── olympiad-calendar.schema.json
├── curricula/
│   └── ncert/
│       ├── index.json
│       ├── grade-06/
│       │   ├── manifest.json
│       │   ├── subjects/             # 4 core subject files
│       │   ├── textbooks.json
│       │   ├── resources/            # per-chapter resource records
│       │   ├── mappings/             # legacy Grade 6 topic/exam map
│       │   ├── enrichment/
│       │   ├── curriculum-gaps/
│       │   ├── popular-topics/
│       │   └── exams/                # Grade 6 exam catalogue
│       └── grade-07..grade-12/
│           ├── manifest.json
│           └── subjects/             # one JSON file per subject
├── exams/
│   └── india/grade-07-12/
│       ├── manifest.json             # categories + 2026–27 calendar
│       └── *.json                    # category catalogues
├── mappings/
│   └── grade-07..grade-12/
│       ├── manifest.json
│       └── *.json                    # subject mapping files
└── reasoning/
    └── ncert/
        ├── grade-06.json
        └── grade-07.json
```

## Folder conventions and current exceptions

- `boards/registry.json` lists supported boards and their metadata.
- `schemas/` contains the JSON Schema contracts used by content maintainers and validators.
- `curricula/ncert/index.json` is the grade catalogue. Its `subjectCount` values must match each grade's `manifest.json`.
- Each grade manifest points to its subject files. Subject files share a common envelope: board, grade, subject identity, academic year, source/textbook metadata and topic records. Optional chapter inventories, learning resources and chapter videos are extensions of that envelope.
- Grade 7 has ten separate subject files and 80 topic guides. Grades 8–12 keep their own manifest and subject files; their catalogues are discovery/pathway content, not complete lesson libraries.
- **Grade 6 is the legacy layout.** Its four subject files are already canonical, but its resources, topic/exam mappings, enrichment, curriculum gaps, popular topics and exam catalogue remain nested under `curricula/ncert/grade-06/`. The generator still reads these exact paths. Do not move them without updating the generator, validator, UI/runtime contracts and all references in the same change.
- **Grade 7–12 use the newer shared layout** for topic/exam mappings under `content/mappings/grade-XX/`; their exam pathways and calendar are in `content/exams/india/grade-07-12/`.
- This means the curriculum/subject layer is consistent across grades, but the companion-data layout is not yet fully normalized. A future migration can move Grade 6 companion data into the shared top-level `mappings/`, `exams/` and resource conventions. Until then, document and preserve the legacy paths.
- Reasoning is a cross-curricular strand and remains outside subject folders at `reasoning/<board>/grade-XX.json`.

## Adding or updating curriculum content

1. Confirm board, grade, academic year and authoritative syllabus/textbook edition.
2. Register or update the board in `boards/registry.json` when required.
3. Add/update the grade manifest and one subject file under `curricula/<board>/grade-XX/subjects/`.
4. Keep topic IDs stable. Update the manifest counts whenever subject topic/chapter counts change.
5. Add original learning objectives, explanations, worked examples, misconceptions, activities and practice. Do not simply reproduce a chapter list.
6. Put cross-topic exam mappings, resource catalogues and exam records in the grade's established companion-data location. Follow the current grade convention; do not create a new parallel folder structure.
7. Record source URLs, academic year, review date and verification status where the schema supports them.
8. Update the grade index, research notes and audit when public coverage or source claims change.

## Structured lessons\n\nStructured, multi-stage learning journeys live under `lessons/<board>/grade-XX/<subject>/`. Each lesson is separate from React presentation code and maps to an existing stable topic ID. The content generator publishes these lesson files under `public/lessons/`; edit the canonical JSON only. Add schema and validator coverage whenever a new lesson contract is introduced. The first pilot is Grade 6 Mathematics, Equivalent fractions (`m7-1`).\n\n## Logical reasoning banks

Logical reasoning is a cross-curricular learning strand, not a chapter hidden inside Mathematics. Canonical banks live at `reasoning/<board>/grade-XX.json`.

- Grade 6 and Grade 7 are published.
- Use stable, unique question IDs and valid skill IDs.
- Include age-appropriate Foundation, Core and Challenge questions where appropriate.
- Write original prompts, distractors, hints and worked explanations.
- Ensure each closed-form question has one defensible answer and that the answer appears in its options.
- Never copy proprietary worksheets, paid workbooks or third-party question banks.

## Learning resources

### Khan Academy

Use subject-level `learningResources[]` for direct course links. Include provider, title, URL, alignment classification and an explanatory note. Use `direct-chapter-sequence` only after comparing the course units with the current chapter inventory; use `supplemental-not-board-mapped` when it is useful practice but does not follow the board sequence.

For Grade 7, Mathematics links to the 15-unit New NCF course. Science is explicitly supplemental, not NCERT chapter-mapped. The UI should show Khan Academy links only where a subject declares a relevant course; do not generate misleading generic links for every subject.

### YouTube

- Every topic should expose a topic-specific YouTube discovery link.
- Add `topics[].videos[]` only when a direct video is a meaningful match for that topic.
- Keep chapter-wide links in `chapterVideos[]`; do not imply a chapter video teaches every skill in a broad subject strand.
- Retain `sourceUrl` and a review status. Grade 7 directory-sourced links remain `source-listed; preview before use` until a human checks the actual video.
- Preview creator, language, age suitability, accuracy and current textbook alignment before recommending a video.
- Do not invent YouTube IDs, creators, durations or verification dates.

See [Grade 7 video resources](../docs/content/grade7-video-resources.md).

## Validation and generated output

```bash
npm install
npm run validate:content
npm run typecheck
npm run build
```

- `npm run build:content` generates runtime catalogues under `public/`.
- `npm run validate:content` regenerates catalogues, validates Grade 6 and Grades 7–12 content/mappings/resources/calendar, then invokes the reasoning validator.
- `npm run validate:reasoning` validates the standalone reasoning banks.
- `npm run typecheck` runs TypeScript without emitting files.
- `npm run build` generates content and runs the Next.js production build.

GitHub Actions are intentionally not part of the current workflow. Run checks locally; do not dispatch or enable workflows as part of routine content changes.

## Coverage and limitations

- Grade 6 has four core subject files and remains the more mature learning experience. Its curriculum is an editorial learning outline, not an exhaustive textbook transcription.
- Grade 7 has ten subjects and 80 topic guides. Mathematics, Science, Social Science and Physical Education have explicit chapter relationships. Hindi/Sanskrit textbook chapter inventories still need edition confirmation.
- Grade 7 direct video references are source-listed, not independently reviewed endorsements. YouTube discovery links are not curated lessons.
- Grades 8–12 provide curriculum discovery and exam-pathway catalogues, not complete lesson libraries.
- NCERT/CBSE is the first populated board. Telangana State Board, ICSE/ISC and Cambridge IGCSE are expansion targets until verified subject content is added.
- A resource record or official textbook link does not prove that a particular video, exercise or printed page has been checked.
- Recheck annual exam eligibility, dates, fees and registration rules against current organiser notices.

## Copyright and attribution

Do not copy or re-host copyrighted textbooks, proprietary worksheets, paid question banks or past papers. Link to official sources and create original teaching material. Keep source references and verification status with the content.
