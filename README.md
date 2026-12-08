# Launchpad — NCERT Learning Workspace

Launchpad is a mobile-friendly, static learning workspace. The first content release focuses on the current NCERT Grade 6 textbooks: **Ganita Prakash (Mathematics)** and **Curiosity (Science)**.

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

## Data and privacy
Progress is stored in localStorage on the current browser/device. It does not sync across devices and no student account or personal data is sent to a server. Export a JSON backup before changing devices or clearing browser storage.

## Roadmap
Grade 6 is the active content release. The same chapter/topic/resource data model is designed to add Grades 7–12 in later iterations.