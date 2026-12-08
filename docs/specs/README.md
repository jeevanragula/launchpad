# Specifications

This directory contains the durable, testable requirements for Launchpad work.

## Lifecycle

See [Spec-driven development](../development/spec-driven-development.md) for the required workflow and definition of done.

- `active/`: proposed, ready, in-progress, blocked or awaiting acceptance.
- `completed/`: accepted work with validation evidence.
- `templates/`: reusable specification templates.

## Active specifications

| ID | Specification | Priority | Status |
| --- | --- | --- | --- |
| LP-LEARN-001 | [Grade 6 learning loop and mastery pilot](active/LP-LEARN-001-grade-6-learning-loop.md) | P0 | In progress |
| LP-VIDEO-001 | [English-language educational video verification](active/LP-VIDEO-001-video-verification.md) | P1 | Proposed |
| LP-EXAM-001 | [Exam calendar and lifecycle completeness](active/LP-EXAM-001-exam-calendar.md) | P1 | Proposed |

These are captured from product-planning discussions and are not yet Ready or approved for implementation. Review scope and acceptance criteria before starting.

## Creating a specification

1. Assign the next stable ID from the relevant workstream prefix.
2. Copy [the feature spec template](templates/feature-spec.md).
3. Add the new spec to this index and the project backlog.
4. Keep one spec focused on one coherent outcome.
5. Move it to `completed/` only after acceptance and evidence are recorded.

## ID conventions

- `LP-LEARN-###`: learning experience and pedagogy
- `LP-CONTENT-###`: curriculum and learning content
- `LP-VIDEO-###`: video/resource ingestion and verification
- `LP-EXAM-###`: exams, competitions and calendar
- `LP-PLATFORM-###`: app, infrastructure, auth, data and platform
- `LP-QUALITY-###`: cross-cutting quality, accessibility and safety
