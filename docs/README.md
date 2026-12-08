# Documentation

This is the maintainer documentation hub. Start here, then follow the category that matches your work. Keep this page short; detailed rules belong in the relevant guide.

## Repository-wide agent guidance

[AGENTS.md](../AGENTS.md) defines the mandatory project guardrails. Reusable task playbooks live in [`.agents/skills/`](../.agents/skills/); load the relevant skill before starting that kind of work.

## Structure

```text
docs/
├── README.md
├── product/       # Product direction and accepted decisions
├── architecture/  # System and repository architecture
├── development/   # Engineering workflow and standards
├── specs/         # Feature requirements and acceptance criteria
├── backlog/       # Prioritised work register
├── content/       # Content authoring and resource reviews
├── research/      # External curriculum and exam research
├── quality/       # Audits, alignment and quality snapshots
└── archive/       # Retired material; not part of the active product
```

## Where to go

| If you are… | Read |
|---|---|
| Defining product behaviour or principles | [Product decisions](product/decisions.md) |
| Changing app structure, data flow or canonical ownership | [Repository architecture](architecture/repository-structure.md) |
| Starting or implementing a feature | [Spec-driven development](development/spec-driven-development.md), then [spec index](specs/README.md) |
| Choosing the next work item | [Project backlog](backlog/README.md) |
| Adding or reviewing curriculum/resources | [Content authoring guide](../content/README.md) and [Grade 7 video resource notes](content/grade7-video-resources.md) |
| Researching competitions or curriculum | [Grade 6 exam research](research/grade6-exam-research.md), [Grades 7–12 research](research/grade7-12-research.md) |
| Reviewing current quality and grade consistency | [Grade 6–7 alignment audit](quality/grade-6-7-alignment-audit.md), [Grade 6 quality snapshot](quality/content-quality-audit-2026-12-08.json) |

## Source of truth

- Product code: `app/` and `components/`.
- Canonical learning data: `content/`; generated runtime data: `public/`.
- Build and validation logic: `scripts/`.
- Durable requirements: `docs/specs/`.
- Prioritised work: `docs/backlog/README.md`.
- Accepted cross-project decisions: `docs/product/decisions.md`.
- External research is supporting evidence, not canonical curriculum or organiser data. Current official board/organiser notices take precedence.

## Project scope at a glance

- Grades 6–7: populated NCERT/CBSE learning catalogues; Grade 6 is the primary learning experience.
- Grades 8–12: curriculum discovery and exam pathways, not complete lesson libraries.
- Telangana State Board, ICSE/ISC and Cambridge IGCSE are expansion targets, not complete coverage claims.
- Grade 7 includes ten subjects, 80 topic guides and an organiser-sourced event calendar. See the alignment audit for qualifications and outstanding editorial work.

## Validation

```bash
npm install
npm run validate:content
npm run typecheck
npm run build
```

Do not run or dispatch GitHub Actions in this workflow. Report checks that were not run.

## Maintenance

Substantial work must follow the [spec-driven development process](development/spec-driven-development.md). Update the relevant spec, backlog, decision record and category document; avoid adding another top-level index unless it serves a distinct audience.
