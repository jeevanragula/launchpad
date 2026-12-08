# Launchpad — child-first NCERT learning companion

Launchpad is evolving from a topic tracker into a guided learning space for children and a calm progress companion for parents.

## Product principles

- Understanding matters more than ticking a box.
- Every topic should have a clear path: read, watch, explore, practise, explain and review.
- Curriculum references and external resources must be verified; never invent textbook page numbers, video IDs or lesson links.
- Children control their learning pace. Parent visibility is limited to learning progress, not surveillance.
- Local progress works without an account. Family cloud sync is optional.

## Stack

- Next.js 15, React 19 and TypeScript
- Responsive CSS design system and Lucide icons
- Firebase Authentication (Google provider)
- Cloud Firestore for per-learner progress
- Netlify static export (out/)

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

## Current learning experience

- Daily learning plan with adjustable study-time target
- Grade 6 subject and chapter explorer
- Topic-level learning goals, notes and self-reflection
- Resource shelf for NCERT, Khan Academy, DIKSHA, video discovery and interactive science resources
- Self-reported confidence and spaced revision reminders
- Parent learning snapshot with subject-level progress and topics that may need support
- Local-first persistence and optional family cloud sync

## Content quality and honest limitations

The Grade 6 curriculum currently contains four subjects, 41 chapters/units and 124 topics. Existing curriculum data is preserved in public/data.js. Curated topic-level resource overrides live in public/resources.json and are loaded by the app.

The first curated resource pilot is Equivalent Fractions (m7-1): it has a direct Khan Academy Grade 6 video lesson, a supplementary Khan Academy article, a direct Fractions course mapping and a five-question formative check with explanations. The NCERT chapter entry point is mapped, but the exact printed page and topic-page range are still pending verification. Not every other topic yet has a verified individual video, article, Khan Academy lesson, NCERT printed-page range or exercise mapping. The interface labels discovery searches and chapter-level links honestly rather than presenting them as vetted resources. These mappings require editorial verification against the official 2026–27 textbooks and the live resource pages.

Khan Academy progress is not scraped. Scraping or automated extraction is not an appropriate integration. Launchpad links to learning resources and tracks its own topic progress and reflections. Any future progress import must use an officially supported export or integration.

## Important product limitations

- Grade 6 is the only active curriculum at this stage. Grades 7–12 are not represented as complete.
- The parent dashboard reads profiles in the configured Launchpad family. A child must sign in once to create their profile.
- The daily plan is a starter recommendation, not yet a school timetable-aware planner.
- Self-assessment is child-reported and should not be interpreted as an objective grade.
- Firestore rules and environment variables must be configured before cloud sync is available.

## Next content milestones

1. Verify Grade 6 Mathematics NCERT page and exercise mappings.
2. Curate one individual video and one age-appropriate reading resource per topic, with creator/publisher, duration and verification date.
3. Map exact Khan Academy units, lessons and exercises where an accurate match exists.
4. Add reviewed question banks, worked solutions and topic-level mastery checks.
5. Expand the same quality standard across Science, Social Science and English before adding Grades 7–12.


## Curriculum content

Canonical board-agnostic content lives in [`content/`](content/README.md), split by board, grade, subject and mapping. NCERT/CBSE is the first populated source. Telangana State Board, ICSE/ISC and Cambridge IGCSE are registered for future verified content. The product is learning-first: develop original explanations, examples, misconceptions, activities and practice beyond textbook chapter lists. Runtime catalogues are generated by `npm run build:content`.
