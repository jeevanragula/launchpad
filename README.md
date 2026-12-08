# Launchpad — NCERT Learning Workspace

Launchpad is a mobile-friendly, static learning workspace. The first content release focuses on four NCERT Grade 6 subject areas: **Ganita Prakash (Mathematics)**, **Curiosity (Science)**, **Exploring Society: India and Beyond (Social Science)** and **Poorvi (English)**.

## Run locally
Open `index.html` or run `python3 -m http.server 8000` in this directory. No npm install, framework, bundler or build step is required.

## Deploy on Netlify
- Build command: leave empty
- Publish directory: `.`

## Current Grade 6 scope
- Mathematics: 10 chapters, with topic and subtopic breakdowns
- Science: 12 chapters, with topic and subtopic breakdowns
- Social Science: 14 chapters, with topic and subtopic breakdowns
- English: 5 thematic units, with lesson-level topics and subtopics
- Per-topic resources: official NCERT textbook, Khan Academy course/topic search for mathematics, NCERT CIET/DIKSHA activities where mapped, topic-specific YouTube search, and relevant interactive science resources
- Topic progress: Not started, Learning, Practising, Mastered
- Four-step learning checklist and personal notes
- Local browser persistence and JSON export/import

## Resource quality notes
- NCERT textbook and CIET/DIKSHA URLs point to official NCERT ecosystem resources.
- Khan Academy Class 6 Maths is the NCERT-aligned course. Topic search links are labelled as searches, not individual lessons.
- YouTube links open a topic-specific search, not a pre-approved individual video. Preview the creator and lesson before use.
- Some topics do not yet have a dedicated DIKSHA activity. Those topics still link to the official textbook and other topic discovery resources.

## Google sign-in and Firebase sync
The app includes Firebase Authentication (Google provider) and Cloud Firestore sync. To activate it:
1. Create a Firebase project and register a Web App.
2. In Firebase Authentication, enable **Google** as a sign-in provider.
3. Add your Netlify hostname (for example, `launchpad-roadmap.netlify.app`) under Authentication → Settings → Authorized domains. Add `localhost` for local development.
4. Create a Cloud Firestore database.
5. Copy the Firebase Web App config into `firebase-config.js` (replace the placeholder values).
6. Publish the included `firestore.rules` to the Firestore Rules tab.
7. Redeploy the static site and sign in with Google.

Progress is stored locally first, then synced to `users/{uid}/launchpad/grade6` in Firestore. When a user signs in, local and cloud topic records are merged using each topic's latest update timestamp. Firestore rules restrict reads and writes to the authenticated owner. Firebase web config values identify the project; access control is enforced by Authentication and Firestore Rules.

If Firebase has not been configured yet, Launchpad continues in local-only mode. Export a JSON backup before changing devices or clearing browser storage.

## Roadmap
Grade 6 is the active content release. The same chapter/topic/resource data model is designed to add Grades 7–12 in later iterations.