# Grade 6–7 alignment and Grade 7 content-quality audit

Reviewed: 9 December 2026  
Scope: curriculum manifests and subject files, topic guides, chapter relationships, learning resources, reasoning banks, exam mappings and organiser schedules.

## Structural alignment

Both grades use the same core curriculum model:

`board → grade manifest → subject file → topic learning record`

| Grade | Subject files | Topic guides | Current role |
| --- | ---: | ---: | --- |
| Grade 6 | 4 | 124 | Primary/more mature learning experience |
| Grade 7 | 10 | 80 | Newer subject-specific learning guides and resource catalogue |

Grade 7 has ten separate subject files. Art Education, Physical Education & Well-being, and Vocational Education are separate curricular areas; their presence does not imply that every school offers all three.

The subject/manifest layer is aligned, but companion-data folders are not fully normalized:
- Grade 6 retains its legacy `resources/`, `mappings/`, `enrichment/`, `curriculum-gaps/`, `popular-topics/` and `exams/` directories under `curricula/ncert/grade-06/`.
- Grade 7–12 topic/exam mappings live under `content/mappings/grade-XX/`.
- Grade 7–12 exam pathways and the calendar live under `content/exams/india/grade-07-12/`.

This is documented migration debt, not a reason to move files casually. The generator and validator currently depend on the Grade 6 paths. Normalize them only as a coordinated migration that updates scripts, runtime contracts, UI references and documentation together.

## Grade 7 subject coverage

| Subject | Topics | Chapter inventory | Topic-to-chapter links | Direct video references |
| --- | ---: | ---: | ---: | ---: |
| Mathematics | 15 | 15 | 15 | 15 chapter / 12 topic |
| Science | 12 | 12 | 12 | 18 chapter / 18 topic |
| Social Science | 12 | 12 | 12 | 24 chapter / 24 topic |
| English | 6 skill strands | 15 literature chapters | No forced one-to-one mapping | 15 chapter / 0 topic |
| Hindi | 6 skill strands | Not verified | Not applicable | 10 chapter / 0 topic |
| Sanskrit | 8 skill strands | Not verified | Not applicable | 21 chapter / 0 topic |
| Computational Thinking & AI | 8 skill strands | Not a textbook chapter inventory | Not applicable | 0 direct videos |
| Art Education | 4 skill strands | Not supplied | Not applicable | 0 direct videos |
| Physical Education & Well-being | 6 topics | 6 Khel Yatra units | 6 | 0 direct videos |
| Vocational Education | 3 skill strands | Not supplied | Not applicable | 0 direct videos |

Total: 80 topic guides across ten subjects. Every topic has a description, learning objectives, examples, misconceptions and an activity.

Mathematics follows the 15 listed Ganita Prakash chapters. Science and Social Science follow their 12-chapter inventories. Physical Education maps to the six Khel Yatra units. English remains a set of language skill strands alongside its literature chapter list. Hindi and Sanskrit chapter inventories remain unfilled until the prescribed textbook edition is confirmed.

## Learning resources

- Mathematics links to Khan Academy's [KA Math Class 7 (New NCF)](https://www.khanacademy.org/math/ka-math-class-7-ncf), whose 15-unit sequence matches the current chapter list.
- Science links to [Grade 7 Science practice](https://www.khanacademy.org/science/grade-7-science) as supplemental practice, not as an NCERT chapter-mapped course.
- Khan Academy links should appear only for subjects with an explicit course record.
- Every topic has a YouTube discovery link. Direct video links are separate topic/chapter records and remain source-listed until previewed.
- Source directories provide direct chapter videos for Mathematics, Science, Social Science, English, Hindi and Sanskrit. These are not independently reviewed endorsements.
- Art, Physical Education, Vocational Education and CT/AI link to relevant official handbook/textbook or resource directories where available; no direct video course is claimed where none was identified.

See [Grade 7 video resources](../content/grade7-video-resources.md) for source directories and review rules.

## Logical reasoning

Grade 6 and Grade 7 both have published NCERT reasoning banks. Grade 7 contains 15 original questions across seven skills: number patterns, mathematical reasoning, analogies, spatial visualization, arrangements, syllogisms and multi-step puzzles. It includes Foundation, Core and Challenge difficulty, hints, worked explanations and prompts for learners to justify their reasoning.

Structural checks cover unique IDs and answer membership in options. Teacher/classroom review is still recommended for ambiguity, explanation quality and age calibration.

## Exam mappings and calendar

- Grade 7 topic-to-exam mapping keys were aligned to the application's subject IDs and topic order across all ten subjects.
- Grade 7 Mathematics mapping covers 15 topics.
- The dated organiser calendar is stored in `content/exams/india/grade-07-12/manifest.json` and included in generated runtime data.
- The calendar contains **41 event records** across SOF, SilverZone live schedule references, Unified Council, HBCSE/IAPT and IARCS. It has nine source records.
- SilverZone dates remain live-source links because the current official schedule is embedded in a live page and dates could not be independently extracted.
- Past/upcoming dates are labelled dynamically. Unannounced dates remain pending; tentative months are not presented as confirmed dates.
- Eligibility ranges are explicit. IOQM/RMO/INMO and NSEJS are not shown as Grade 7 eligible.

## Validation and review status

Repository-level data checks performed against the canonical GitHub files:
- Grade 7 manifest declares ten subjects and 80 topic records.
- All 80 topic guides include descriptions, objectives, examples, misconceptions and activities.
- Chapter references resolve for Mathematics, Science, Social Science and Physical Education.
- Topic mapping keys are aligned with the Grade 7 subject/topic IDs.
- Grade 7 reasoning bank has 15 questions with unique IDs and answer values present in their option lists.
- Calendar contains 41 unique event IDs with official HTTPS URLs, valid date formats and explicit grade ranges.
- Grade catalogue subject counts were cross-checked against the individual grade manifests; Grade 7's index count needed correction from eight to ten.

GitHub Actions were not dispatched. A local npm install, typecheck and production build were not run in this environment. Run the documented local commands after pulling the changes.

## Remaining editorial work

1. Confirm Hindi and Sanskrit chapter inventories against the exact prescribed textbook editions.
2. Preview linked YouTube videos and record human review status.
3. Review explanations and activities with a teacher/learner pilot, including the age calibration of reasoning challenges.
4. Keep annual exam dates and eligibility current against organiser notices.
5. Plan a future coordinated migration of Grade 6 companion-data folders into the shared mappings/exams/resource conventions; do not move these paths without updating the generator and validator.
