# Grade 6–7 alignment and resource audit

Reviewed: 2026-12-09  
Scope: canonical NCERT grade manifests, Grade 7 subject JSON files, topic-resource UI, reasoning-bank catalogue generation and Olympiad navigation.

## Structural comparison

| Area | Grade 6 | Grade 7 | Finding |
|---|---:|---:|---|
| Subject files | 4 | 8 | Same manifest → subject-file model; Grade 7 includes additional language and enrichment subjects |
| Topic count in manifest | 124 | 73 | Counts are manifest declarations; Grade 7 has a smaller but broader subject catalogue |
| Subject-level learning guides | Yes | Yes | Both use topic-level learning records |
| Chapter inventories | Chapter objects in core subjects | Available for Mathematics, Science, Social Science and English; absent for Hindi and Sanskrit | Similar but not yet uniform |
| Direct topic YouTube links | Curated resource catalogue and topic discovery | Selected direct links in Mathematics, Science and Social Science; none in English, Hindi, Sanskrit, CT/AI or Arts/PE | Uneven |
| Khan Academy | Existing Grade 6 resource records | No curated Grade 7 per-topic mappings | Topic-search discovery links are now shown in the grade library for all topics; they are not verified lesson mappings |
| Logical reasoning | Published bank | Published bank added in this change | Both grades available; Grade 7 needs editorial/classroom review |

## Grade 7 subject-level snapshot

The eight Grade 7 subject files contain 73 topic records in total. The core subject files contain chapter inventories: Mathematics (15), Science (12), Social Science (12) and English (15). Hindi and Sanskrit currently have no chapter inventory. Computational Thinking & AI and Arts/PE/Vocational Education are structured as topic outlines.

Direct topic video counts at review time:

| Subject | Topics | Direct videos |
|---|---:|---:|
| Mathematics | 12 | 12 |
| Science | 12 | 11 |
| Social Science | 12 | 10 |
| English | 6 | 0 |
| Hindi | 6 | 0 |
| Sanskrit | 8 | 0 |
| Computational Thinking & AI | 8 | 0 |
| Arts, PE & Vocational Education | 9 | 0 |

The absence of a direct video does not mean a topic has no external learning resource: the UI provides a topic-specific YouTube discovery link and now a Khan Academy search link. Search results must be previewed for grade fit and correctness.

## Changes in this update

- Added `content/reasoning/ncert/grade-07.json`: 15 original questions across number patterns, mathematical reasoning, analogies, spatial visualization, arrangements, syllogisms and multi-step puzzles. Each question has a difficulty, hint, worked reasoning explanation and a prompt asking the learner to justify the method.
- The existing content generator recursively discovers published reasoning banks and generates the runtime index, so the Grade 7 bank appears in the reasoning selector after `npm run build:content`.
- Added Khan Academy search links beside YouTube discovery on every topic card in the grade library. These are search links, not claims that a particular Khan Academy lesson has been checked against the topic.
- Added the Grade 7–12 exam pathway catalogue to the main Exams & Olympiads view, in addition to the grade library's existing exam section.
- Archived the standalone root-level `olympiads.html` under `docs/archive/`. A root HTML file is not an App Router page and was not part of the Next.js route structure. The in-app catalogue now displays Grade 7–12 pathways, but the standalone page's dated 2026–27 calendar has not yet been migrated into structured data.

## Remaining content-quality work

1. Grade 7 is not yet at Grade 6's depth. Some language and enrichment subject files reuse broad example patterns; they need subject-specific worked examples, misconceptions, activities and assessments.
2. Chapter inventories and topic-to-chapter relationships need to be made consistent across all Grade 7 subjects. Do not infer a chapter mapping where the source does not support it.
3. Curate direct Khan Academy course/unit/lesson URLs for each suitable topic and record a verification date. Current links are discovery searches only.
4. Add suitable, reviewed video and reading resources for English, Hindi, Sanskrit, Computational Thinking & AI, and Arts/PE/Vocational Education.
5. Migrate the archived Olympiad calendar into canonical JSON with source, published-date, eligibility, date-status and review metadata. Annual dates must be checked against organiser notices before being presented as current.
6. Validate question answers and difficulty with a teacher or learner pilot; automated schema validation cannot establish pedagogical quality.

## Validation performed in this review

- Checked Grade 6 and Grade 7 manifest structure and subject counts.
- Checked Grade 7 reasoning question IDs are unique, every answer appears in its options, and all seven declared skills are represented.
- No GitHub Actions were dispatched. A local npm/typecheck/production build was not run from this environment; run the documented validation commands after pulling the changes.
