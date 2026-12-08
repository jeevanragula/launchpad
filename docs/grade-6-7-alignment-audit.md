# Grade 6–7 alignment and Grade 7 content-quality audit

Reviewed: 2026-12-09  
Scope: canonical NCERT grade manifests, Grade 7 topic guides, chapter relationships, learning resources, reasoning banks, exam mappings and organiser schedules.

## Structural alignment

Grades 6 and 7 share the same source-of-truth pattern: board → grade manifest → one subject JSON per subject → topic-level learning records. Grade 7 has ten separate subject files and Grade 6 has four core subjects. Art Education, Physical Education & Well-being, and Vocational Education are separate curricular areas rather than one combined subject. The broader Grade 7 subject set is intentional; optional subjects should not be mistaken for a claim that every school offers them.

Grade 7 now has 80 topic records across ten subjects. Every topic has a subject-specific description, learning objectives, examples, misconceptions and an activity. Manifest counts and topic IDs are checked against the subject files.

| Subject | Topics | Chapter inventory | Topic-to-chapter links | Topic video links |
|---|---:|---:|---:|---:|
| Mathematics | 15 | 15 | 15 | 15 chapter / 12 topic |
| Science | 12 | 12 | 12 | 18 chapter / 18 topic |
| Social Science | 12 | 12 | 12 | 24 chapter / 24 topic |
| English | 6 skill strands | 15 literature chapters | Skill strands intentionally not forced onto individual chapters | 15 chapter / 0 topic |
| Hindi | 6 skill strands | Video-resource list only; official contents not verified | Not applicable | 10 chapter / 0 topic |
| Sanskrit | 8 skill strands | Video-resource list only; official contents not verified | Not applicable | 21 chapter / 0 topic |
| Computational Thinking & AI | 8 skill strands | Not a textbook chapter inventory | Not applicable | 0 direct videos; official handbook linked |
| Art Education | 4 skill strands | Not supplied | Not applicable | 0 direct videos; resource directory linked |
| Physical Education & Well-being | 6 topics | 6 Khel Yatra units | 6 | 0 direct videos; official NCERT textbook linked |
| Vocational Education | 3 skill strands | Not supplied | Not applicable | 0 direct videos; resource directory linked |

For Mathematics, the 15 topic guides now follow the 15 Ganita Prakash chapter titles. For Science and Social Science, the 12 topic guides follow the listed 12-chapter inventories. Physical Education is split into its own subject file and mapped to the six Khel Yatra units. Chapter IDs are explicit in the topic records and displayed on the topic cards. The English strand remains a set of reading/writing/speaking skills; the 15 literature chapter titles are shown separately rather than inventing a false one-to-one mapping. Hindi and Sanskrit chapter inventories remain unfilled until the prescribed textbook edition is confirmed.

## Learning-resource policy

- Mathematics links directly to Khan Academy's **KA Math Class 7 (New NCF)** course: https://www.khanacademy.org/math/ka-math-class-7-ncf. Its 15-unit sequence matches the current 15 chapter titles.
- Science links to Khan Academy's **Practice Course Grade 7 Science** as supplemental practice only: https://www.khanacademy.org/science/grade-7-science. It includes topics outside the current NCERT chapter list and is not labelled as NCERT-aligned.
- Khan Academy topic-search links appear only for subjects with an explicit Khan Academy course record. Language, Arts and other subjects no longer show irrelevant generic Khan Academy links.
- All topics retain YouTube discovery links. Direct videos remain labelled source-listed and should be previewed before classroom use. KVS eContent directories now provide direct chapter videos for Mathematics, Science, Social Science, English, Hindi and Sanskrit; links are not presented as independently reviewed endorsements.
- No direct video is invented for a topic simply to fill a count. Art, PE, Vocational Education and CT/AI use official handbook/textbook or resource-directory links where available, plus topic-specific YouTube discovery.

## Logical reasoning

Grade 6 and Grade 7 now both have published NCERT reasoning banks. Grade 7 contains 15 original questions across seven skills: number patterns, mathematical reasoning, analogies, spatial visualization, arrangements, syllogisms and multi-step puzzles. The question bank includes Foundation, Core and Challenge questions, hints, worked explanations and prompts for learners to justify their reasoning. The answer keys and option sets pass structural checks; teacher/classroom review is still recommended for pedagogical calibration.

## Exam mappings and calendar

- Rebuilt Grade 7 topic-to-exam mapping keys to match the application’s actual subject IDs and topic order. The former mapping keys used shorthand subject IDs and did not match the UI lookup keys.
- Updated the Grade 7 Mathematics mapping count from 12 to 15 and aligned topic mapping keys across all ten subjects.
- Migrated the dated Olympiad schedule into canonical `content/exams/india/grade-07-12/manifest.json` data. The build now emits the calendar into the runtime catalogue, and the main Exams & Olympiads page plus grade-specific pages render it.
- The calendar includes 41 event records spanning SOF, SilverZone live schedule references, Unified Council, HBCSE/IAPT (including NSEJS and the pending INJSO stage) and IARCS. Official schedule links and eligibility caveats are shown with each record. SilverZone dates are deliberately not copied from the archived prototype because the current official schedule is embedded in a live page and the dates could not be independently extracted; Launchpad links to the current official schedule instead.
- Past and upcoming dates are labelled dynamically. Unannounced dates remain pending; tentative months are not rendered as confirmed dates.
- Grade eligibility is explicit. For example, IOQM/RMO/INMO and NSEJS are not shown as Grade 7 eligible; they appear only for their applicable grade ranges.

## Validation performed

- Compared all eight Grade 7 subject files with the Grade 7 curriculum manifest and mapping manifest.
- Checked all 80 topic records have descriptions, objectives, examples, misconceptions and activities.
- Checked Mathematics, Science, Social Science and Physical Education topic-to-chapter IDs resolve to existing chapter records.
- Checked direct video counts, learning-resource metadata, and duplicate examples/activities.
- Checked all Grade 7 topic mapping keys exist and align to topic indices.
- Checked 15 Grade 7 reasoning questions have unique IDs and answer values present in their option lists.
- Checked the 40 calendar event records have unique IDs, official HTTPS URLs and explicit grade ranges.
- GitHub Actions were not dispatched. A local npm install/typecheck/production build could not be run in this environment because the GitHub repository could not be cloned; run the repository's documented local validation commands after pulling these commits.

## Remaining editorial review

1. Confirm Hindi and Sanskrit chapter inventories against the exact school-prescribed NCERT/state-board editions before adding chapter IDs.
2. Preview each linked YouTube video and record a human review status; source-directory presence alone is not an endorsement.
3. Review Grade 7 explanations and activities with a teacher or learner pilot, especially sensitive health topics and the age calibration of reasoning challenges.
4. Keep annual dates and eligibility under review as organisers publish updates. The organiser notice takes precedence over this calendar.
