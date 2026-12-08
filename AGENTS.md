# Launchpad repository instructions

These instructions apply to the entire repository and take precedence over generic agent defaults. Read this file before planning or changing code, content, tests or documentation.

## Mission and product principles

Launchpad is a learning platform, not a textbook mirror or a collection of links. Optimise for conceptual understanding, reasoning, independent problem-solving, age-appropriate practice and demonstrable learning progress.

- Teach concepts and reasoning; do not merely list answers or chapters.
- NCERT/CBSE is the first populated curriculum, not the only intended board. Never imply Telangana State Board, ICSE/ISC or IGCSE coverage is complete until verified content exists.
- Keep curriculum facts, textbook edition, academic year, source provenance and review status explicit.
- Prioritise correctness and learner safety over content volume or feature count.

## Mandatory workflow

1. **Inspect before editing.** Read the relevant docs, schemas, existing examples, generator, validator and UI consumers. Do not infer architecture from filenames alone.
2. **Use spec-driven development.** For substantial work, find or create a spec in `docs/specs/` before implementation. A chat request is not a substitute for a repository requirement. Follow [the SDD process](docs/development/spec-driven-development.md).
3. **Load the relevant skill.** Use the task-specific playbook under `.agents/skills/<skill-name>/SKILL.md`. Skills supplement these rules; they do not override them.
4. **Keep scope cohesive.** Avoid unrelated refactors, speculative abstractions, unnecessary dependencies and duplicated sources of truth.
5. **Update records.** Keep the spec, backlog, decision log, category docs and indexes consistent with the implementation.
6. **Validate and report.** Run appropriate local checks, record exact outcomes and report anything not run. Never claim a check passed without running it.

## Non-negotiable repository rules

- Canonical curriculum, exam, mapping, resource and reasoning data belongs under `content/`. Generated runtime output under `public/` must not be edited by hand.
- Inspect and preserve existing schemas and stable IDs. Update manifests, indexes, counts, schemas, generators and validators together when the data contract changes.
- Keep JSON files focused and modular: board → grade → subject → topic; do not create oversized catch-all files or parallel data trees.
- Do not duplicate canonical data in documentation, generated output or application constants.
- Preserve existing Grade 6 legacy companion-data paths until a coordinated migration updates every reader, writer, validator and consumer atomically.
- Separate topic-level direct videos from chapter-level videos and search/discovery links. A search URL is not a verified recommendation.
- Do not claim a video is reviewed, English-narrated, accurate or age-suitable without evidence. Distinguish spoken language from subtitles.
- Distinguish official textbook/chapter mappings from editorial topic guides and broad exam-theme connections.
- Never invent curriculum facts, textbook editions, chapter names, exam dates, fees, eligibility, video IDs, source metadata or verification status.
- Do not copy/re-host copyrighted textbooks, proprietary worksheets, paid question banks or past papers. Create original explanations and questions and link to authoritative sources.
- Treat learner data as sensitive. Preserve Firebase rules and existing access boundaries; never commit secrets, service-account credentials or private learner data.
- Consider accessibility, mobile usability, privacy and child safety for learner-facing changes.

## Product quality gates

Before calling a feature complete, ask:

- Does it solve a real learner/parent problem?
- Does it teach understanding or improve independent problem-solving?
- Are the explanations, examples, questions and answers correct?
- Is the content appropriate for the stated grade and prerequisite knowledge?
- Can the learner recover from mistakes with useful feedback?
- Are claims and links traceable to trustworthy sources?
- Does it behave consistently across grades/subjects and on mobile?
- Is progress or mastery based on meaningful evidence rather than page views or a single guess?
- Are empty, loading, error and unavailable-resource states handled?

Do not add content volume as a substitute for learning quality. Prefer a complete, tested learner journey over many shallow pages.

## Validation commands

Use the scripts that actually exist in `package.json`. Current baseline:

```bash
npm install
npm run validate:content
npm run typecheck
npm run build
```

For a focused change, also run the narrowest relevant validator/test. Inspect generated output and representative UI when content or rendering changes. If dependencies are unavailable, state that validation was not run.

## Git and delivery constraints

- The project owner prefers direct commits to `main`; do not create a pull request unless explicitly requested.
- **Never run or dispatch GitHub Actions.**
- Do not force-push or overwrite concurrent changes. Check the current branch/head before updating it.
- Use clear, scoped commit messages. Include the spec ID for spec-driven work.
- Final report: summarize changed files/behaviour, commit, checks actually run, checks not run and remaining risks.

## Skills index

Load the relevant skill before the corresponding work:

| Skill | Use when |
|---|---|
| [Spec-driven workflow](.agents/skills/spec-driven-workflow/SKILL.md) | Planning, specifying, implementing or closing substantial work |
| [Curriculum content authoring](.agents/skills/curriculum-content-authoring/SKILL.md) | Adding/changing boards, grades, subjects, topics, chapters or learning resources |
| [Learning quality review](.agents/skills/learning-quality-review/SKILL.md) | Reviewing pedagogy, explanations, questions, reasoning or mastery |
| [External resource verification](.agents/skills/external-resource-verification/SKILL.md) | Reviewing YouTube/Khan Academy links, exam sources, dates or eligibility |
| [Architecture consistency](.agents/skills/architecture-consistency/SKILL.md) | Changing app architecture, schemas, data flow, persistence, generators or validators |

When more than one skill applies, load all relevant skills. Do not load unrelated skills merely to increase process overhead.
