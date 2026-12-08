# Launchpad learning content

The `content/` directory is the canonical, version-controlled source of learning material. Runtime catalogues under `public/` are generated; never edit generated files directly.

## Product architecture

Content is independent of the React UI. The same lesson model can be rendered in the child learning flow, parent preview, teacher/editorial review and future mobile clients.

- **Curriculum** describes alignment: board → grade → subject → chapter → topic.
- **Lessons** teach a concept: explanation → worked examples → practice → explain-back → activity → spaced review.
- **Resources** link to external books, videos and references. They are optional supplements, not a substitute for original teaching content.
- **Mappings** connect curriculum topics to exams or skills. They must not control the learning sequence.
- **Progress** belongs to a learner and references stable topic/lesson IDs; it must never be stored inside content files.

## Directory structure

- `boards/registry.json`: supported boards and official sources.
- `schemas/`: JSON Schemas for curriculum, exams and lessons.
- `curricula/<board>/grade-XX/`: board-aligned manifests and subject/topic catalogues.
- `lessons/<board>/grade-XX/<subject>/<topic>.json`: one reusable lesson per concept.
- `templates/lesson.template.json`: starting point for new lesson authors.
- `exams/<region>/`: exam pathways grouped by category.
- `mappings/`: topic-to-exam and skill relationships.
- `../public/lessons/`: generated runtime lesson catalogue; do not hand-edit.

## Add a new lesson without changing application code

For a new Grade 6 NCERT topic in an existing chapter:

```bash
npm run content:new -- --board=ncert --grade=6 --subject=mathematics --chapter=fractions --topic=fraction-word-problems
```

The command adds the topic to `curricula/ncert/grade-06/additions.json` and creates its draft lesson file. The build merges the curriculum addition into the learner catalogue automatically.

To add a topic under a new chapter, provide `--chapter-title`, `--subject-name` and optionally `--chapter-number`, `--chapter-summary` and `--textbook-url`. To author a lesson for a topic that already exists, pass `--existing-topic-id` (for example `--existing-topic-id=m7-1`) so the command does not add a duplicate curriculum topic.

The command creates a draft JSON file under the matching board/grade/subject directory. Complete the lesson fields, then set its status to `review`. Run:

```bash
npm run validate:content
npm run typecheck
npm run build
```

After editorial review, set `status` to `published`, record the reviewer and review date, and build again. Published lessons are emitted to `public/lessons/` for runtime delivery. Draft and review content is not included in the public runtime catalogue.

To add a new board, register it in `boards/registry.json`, create its grade and subject manifests, and use the same lesson schema. To add a new subject or grade, add the curriculum metadata and lessons in the corresponding path. UI components should discover content from the generated catalogue, not hard-code board, grade, subject or topic IDs.

## Required lesson quality

Every lesson submitted for review or publication must include:
1. A plain-language explanation and an explanation of why the idea works.
2. At least one fully worked example with reasoning steps.
3. Foundation, application and challenge practice.
4. Correct answers, explanations and a "why" prompt for every question.
5. Explain-back prompts and explicit mastery criteria.
6. Spaced revisit intervals.
7. Source and editorial metadata.

Use original explanations and questions. Do not copy or re-host copyrighted textbooks or paid question banks. Link to official sources, record verification dates, and label uncertain mappings honestly.

## Stable IDs and progress compatibility

IDs are permanent identifiers, not display labels. Do not rename or recycle a published `boardId`, `subjectId`, `chapterId`, `topicId` or lesson `id`. If a concept is substantially replaced, create a new version and provide a migration/alias mapping. This protects learner history when titles, translations or curriculum editions change.

## Editorial lifecycle

`draft → review → published → archived`

Only reviewed, published lessons enter the public runtime catalogue. Keep a reviewer and date for every published lesson. A build failure is preferable to silently publishing incomplete or structurally invalid content.
