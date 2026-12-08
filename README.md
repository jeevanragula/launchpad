# Launchpad

An open-source, child-first learning platform for families. Launchpad combines curriculum discovery, topic-based learning, logical reasoning practice, revision and parent-visible learning progress.

## Project status

- Grades 6 and 7 use the shared board → grade → subject → topic structure. Grade 6 remains the primary learning experience; Grade 7 now includes 80 subject-specific topic guides across ten subjects, chapter mappings for Mathematics/Science/Social Science/Physical Education, Khan Academy course links where relevant, YouTube discovery, a Grade 7 reasoning bank and an integrated organiser-sourced competition calendar.
- Grades 8–12 currently provide curriculum discovery and exam-pathway catalogues, not complete lesson libraries.
- NCERT/CBSE is the first populated board. Telangana State Board, ICSE/ISC and Cambridge IGCSE are registered as expansion targets, not claims of complete coverage.
- Logical reasoning is a separate learning strand with published NCERT Grade 6 and Grade 7 banks (approximately ages 10–13); both include guided, core and challenge questions.
- Grade 7 topic cards offer Khan Academy topic-search links where a subject has a declared course record. Mathematics links to the matching 15-unit New NCF course; Science is explicitly labelled supplemental, not NCERT-mapped.
- The former root-level Olympiad HTML prototype has been archived; Grade 7–12 exam pathways are now shown in the in-app Exams & Olympiads view.
- Learning questions and explanations should be original. Public syllabi may inform skill selection, but proprietary worksheets and past papers must not be copied.

See [the documentation index](docs/README.md) and follow the repository rules in [AGENTS.md](AGENTS.md) for project docs. **All substantial work follows the [spec-driven development process](docs/development/spec-driven-development.md)**; specs, backlog and accepted decisions are stored in the repository so requirements are not lost in chat.

## Quick start

Requirements: Node.js compatible with the installed Next.js version and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The `dev` and `build` commands generate runtime catalogues from canonical files under `content/` before starting Next.js or building the app.

## Local validation

GitHub Actions are intentionally paused/not used for this repository workflow. Do not dispatch or enable workflows as part of routine changes. Validate locally:

```bash
npm install
npm run validate:content
npm run typecheck
npm run build
```

- `npm run validate:content` builds the generated catalogues, validates curriculum/exam/resource mappings and then validates reasoning banks.
- `npm run validate:reasoning` validates reasoning-bank structure and question metadata.
- `npm run build:content` regenerates runtime files under `public/`.
- `npm run typecheck` runs TypeScript without emitting files.
- `npm run build` runs the content generator and Next.js production build.

Generated files under `public/` are build output. Edit canonical source files under `content/`, not generated catalogues.

## Repository map

| Path | Purpose |
| --- | --- |
| `app/` | Next.js routes, layout and global styles |
| `components/` | Product UI |
| `content/` | Canonical curriculum, exam, mapping, resource, enrichment and reasoning data |
| `docs/` | Project documentation, specs, backlog, decisions, research and audits |
| `scripts/` | Content generation and validation |
| `public/` | Generated runtime catalogues and static assets |
| `firestore.rules` | Firestore security rules |
| `netlify.toml` | Netlify build/export configuration |

All grades use a grade manifest and one subject JSON file per subject. Grade 6's former runtime JavaScript catalogue is now generated from the same canonical subject files. See [Content authoring](content/README.md).

## Technology

- Next.js 15, React 19 and TypeScript
- Firebase Authentication (Google provider)
- Cloud Firestore for optional family progress sync
- Lucide React
- Netlify deployment configuration

## Firebase setup

The browser uses Firebase Web App configuration only. Never commit service-account keys, Admin SDK credentials, private learner data or populated secrets.

Configure these variables in `.env.local` and in Netlify:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_ALLOWED_EMAILS` — comma-separated approved family accounts
- `NEXT_PUBLIC_PARENT_EMAILS` — comma-separated parent accounts

In Firebase Console, enable Google sign-in, authorize localhost and the deployed hostname, create Firestore, and publish `firestore.rules` after replacing its explicit account placeholders. Keep the rule allowlist aligned with the environment variables. Cloud sync remains unavailable until this setup is complete; local learning progress should continue to work.

## Content quality principles

- Keep board, grade, subject and topic identity explicit.
- Distinguish verified textbook chapter inventories from editorial learning outlines.
- Keep exact textbook page numbers, lesson links and exam eligibility unset until checked against the authoritative source.
- Label broad topic-to-exam relationships as enrichment or theme connections, not guaranteed exam coverage.
- Record source URLs, academic year, review date and verification status where the schema supports them.
- Give every topic a topic-specific YouTube discovery link; add direct videos only when the topic match is meaningful and the source can be traced.
- Keep chapter-wide video playlists separate from topic-level resources, and mark unreviewed links as source-listed rather than verified.
- Prefer small, independently reviewable JSON files and stable IDs.
- Do not re-host copyrighted textbooks or copy proprietary question banks.

## Open source

Licensed under the [MIT License](LICENSE). Contributions are welcome. Start with [docs/README.md](docs/README.md).
