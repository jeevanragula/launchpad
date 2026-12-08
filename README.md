# Launchpad — child-first learning platform

Launchpad is a guided learning platform for children, with a family progress companion and a content system designed to grow across boards, grades, subjects, languages and learning formats.

## Product principles

- Understanding matters more than ticking a box.
- A daily session focuses on one concept and takes about 20–30 minutes.
- A learner demonstrates mastery through explanation, transfer and spaced revisit—not confidence alone.
- Content is independent of UI code. New lessons are added as structured content, not React changes.
- Curriculum references and external resources must be verified; never invent textbook page numbers, video IDs or lesson links.
- Children control their learning pace. Parent visibility is limited to learning progress, not surveillance.
- Local progress works without an account. Family cloud sync is optional.

## Stack

- Next.js 15, React 19 and TypeScript
- Responsive CSS design system and Lucide icons
- Firebase Authentication (Google provider)
- Cloud Firestore for per-learner progress
- Netlify static export (out/)
- Version-controlled JSON content with generated public catalogues

## Run locally

~~~bash
npm install
cp .env.example .env.local
npm run dev
~~~

Open http://localhost:3000.

## Firebase configuration

The browser uses the Firebase Web App configuration only. No service-account private key or Admin SDK credential belongs in this repository or in client-side code.

Set these variables in .env.local and in Netlify Site configuration → Environment variables:

- NEXT_PUBLIC_FIREBASE_API_KEY
- NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
- NEXT_PUBLIC_FIREBASE_PROJECT_ID
- NEXT_PUBLIC_FIREBASE_APP_ID
- NEXT_PUBLIC_ALLOWED_EMAILS — comma-separated family Google account emails
- NEXT_PUBLIC_PARENT_EMAILS — comma-separated parent account emails

In Firebase Console:
1. Enable Google under Authentication → Sign-in providers.
2. Add the Netlify hostname and localhost under Authentication → Settings → Authorized domains.
3. Create Firestore.
4. Replace the email placeholders in firestore.rules with the exact parent and child Google account addresses.
5. Publish those rules in Firestore → Rules.
6. Set the matching Netlify environment variables and redeploy.

The Firestore data model is families/launchpad/learners/{uid}. Learners can read and write only their own progress. Approved parent accounts can read learner progress for the parent view. The parent view is read-only. The rules intentionally deny access until the placeholder emails are replaced.

## Learning experience

- Grade 6 subject and chapter explorer
- Topic learning goals, reflection and formative questions
- Resource shelf for NCERT, Khan Academy, DIKSHA and discovery resources
- Confidence and spaced revision reminders
- Parent learning snapshot with subject-level progress and topics that may need support
- Local-first persistence and optional family cloud sync

## Extensible content system

The canonical content source lives under `content/`. Curriculum alignment and teaching material are separate:

- Board → grade → subject → chapter → topic defines curriculum structure.
- One lesson JSON file per concept defines explanation, worked examples, misconceptions, graded practice, explain-back prompts, activities and spaced mastery criteria.
- Resources and exam/skill mappings are separate optional metadata.
- Stable IDs protect learner progress when titles, languages or curriculum editions change.

Add a new Grade 6 NCERT topic and lesson without changing application code:

~~~bash
npm run content:new -- --board=ncert --grade=6 --subject=mathematics --chapter=fractions --topic=fraction-word-problems
~~~

For a lesson attached to an existing topic, add `--existing-topic-id=m7-1`. The CLI updates the curriculum extension file and creates a lesson draft. Complete it, set it to `review`, then run `npm run validate:content`. After a human review, set `status` to `published` and record the reviewer/date. The build emits only published lessons into `public/lessons/`; the learner topic view discovers and renders them automatically. See [content authoring guide](content/README.md).

An illustrative Equivalent Fractions lesson is included at `content/lessons/ncert/grade-06/mathematics/equivalent-fractions.json`. It remains a draft until an educator/parent review is recorded.

## Content quality

A reviewable/published lesson must have:
- A plain-language explanation and why-it-works explanation
- At least one worked example
- Foundation, application and challenge questions
- Answers, explanations and a "why" prompt for each question
- Explain-back prompts, activities and mastery criteria
- Spaced review intervals and source/editorial metadata

Original teaching content should be preferred over volume. Do not copy or re-host copyrighted textbooks or paid question banks.

## Validation and CI

~~~bash
npm run validate:content
npm run typecheck
npm run build
~~~

GitHub Actions runs content validation, TypeScript checks and the production build on pushes and pull requests.

## Current limitations

The child topic view now discovers and renders published lesson files automatically. The new-topic CLI currently provides no-code curriculum additions for the active NCERT Grade 6 catalogue; other board/grade curriculum migrations will follow the same schema. A visual multi-editor CMS, teacher/parent publishing roles, evidence-based mastery, session analytics, streaks, weekly goals and rest/screen-time controls remain separate product milestones. Draft files are never shipped to the public lesson catalogue.
