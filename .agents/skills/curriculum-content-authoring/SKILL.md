---
name: curriculum-content-authoring
description: Use when creating, editing, validating or reorganising Launchpad curriculum data, board/grade/subject manifests, topic guides, chapters, reasoning banks, resource mappings or learning content.
---

# Curriculum content authoring

Read `AGENTS.md` and `content/README.md` first. Inspect the relevant schema, manifest, sibling subject files and both generator and validator before editing.

## Canonical structure and invariants

- Canonical data lives in `content/`; `public/` is generated and must not be hand-edited.
- Follow the existing board → grade → subject → topic model and current grade-specific conventions.
- Use one focused JSON file per subject or logical catalogue. Avoid monolithic grade dumps and duplicated data.
- Preserve stable board, grade, subject, chapter, topic and question IDs.
- Update manifest subject/topic/chapter counts and `curricula/<board>/index.json` when required.
- Grade 6 companion resources/mappings/exams currently use legacy nested paths. Do not move them piecemeal.
- Add or update schema and validator rules when introducing a new canonical data contract.
- Keep source metadata, academic year, edition, review date and verification status explicit where supported.

## Learning content quality

- Write original explanations, examples, activities, hints and questions.
- Teach the reasoning process step by step; do not provide answer-only explanations.
- Ensure one defensible answer for closed-form questions and validate answer/options consistency.
- Calibrate vocabulary, number complexity, abstraction and prerequisites to the target grade.
- Include common misconceptions and useful remediation.
- Build progression from guided examples to independent practice and challenge.
- Distinguish textbook chapter inventories from editorial learning strands and enrichment topics.
- Do not claim exact board alignment unless the authoritative current syllabus/textbook edition supports it.

## Resources and copyright

- Khan Academy links must have a meaningful classification and note; supplemental is not board-mapped.
- YouTube search links are discovery only. Direct videos need a meaningful topic match and source traceability.
- Keep chapter-wide videos separate from topic-level videos.
- Never invent source metadata or copy protected books, worksheets, paid question banks or past papers.

## Required validation

Run the relevant scripts from `package.json`, normally:

```bash
npm run validate:content
npm run typecheck
npm run build
```

Inspect the generated catalogue and representative app behaviour. Update relevant research/audit docs and spec evidence. Do not run GitHub Actions.
