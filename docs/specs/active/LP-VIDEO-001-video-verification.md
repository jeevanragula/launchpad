# LP-VIDEO-001 — English-language educational video verification

> Status: Proposed  
> Priority: P1  
> Owner: TBD  
> Created: 2026-12-09  
> Updated: 2026-12-09  
> Target milestone: Grade 6–7 resource quality pass

## 1. Context and problem

Launchpad contains YouTube discovery links and direct video references. A link existing or having an English title does not prove that the video is available, actually teaches the mapped topic, is appropriate for the learner's grade, or is narrated in English. Video links need a repeatable evidence-based review process.

The current user requirement is English-medium learning: educational video narration should be in English. English subtitles alone do not make a non-English narrated video suitable. Indian English is acceptable. Mixed-language narration should be flagged for review. This requirement applies to linked learning videos; it does not remove Hindi or Sanskrit as curriculum subjects.

## 2. Goals and success measures

- Establish a repeatable inventory and verification process for Grade 6 and Grade 7 video resources.
- Separate discovery links from reviewed direct recommendations.
- Reduce broken, mismatched, unsuitable or non-English narrated video recommendations.
- Keep transcripts and detailed review evidence outside compact curriculum JSON.

## 3. Users and primary journey

Primary user: English-medium Grade 6/7 learner. Maintainer/editor reviews candidate videos and approves or rejects them for a specific topic.

## 4. Scope

### In scope

- Inventory all topic-level and chapter-level video links for Grades 6 and 7.
- Check availability, title/channel metadata, language/narration and transcript availability.
- Evaluate topic relevance, concept coverage, factual correctness, grade suitability, teaching quality and spoken English clarity.
- Distinguish topic-specific recommendations from broad search/discovery links and chapter-wide playlists.
- Produce machine-readable reports with evidence and review status.
- Preserve provider-independent interfaces so transcript sources can change.

### Out of scope

- Automatically approving a video solely from its title, description, captions or AI score.
- Treating translated subtitles as English narration.
- Downloading or redistributing copyrighted video/audio.
- Assuming transcript-only review verifies diagrams, experiments, equations or other visual teaching.
- Replacing the existing resource catalogue before a reviewed migration plan exists.

## 5. Requirements

### Functional requirements

- [ ] **FR-01:** Inventory every Grade 6/7 topic and chapter video reference, preserving grade, subject, topic/chapter and source URL.
- [ ] **FR-02:** Record availability, metadata, transcript source, transcript language and review timestamp.
- [ ] **FR-03:** Verify spoken narration language as English; distinguish narration language from subtitle language.
- [ ] **FR-04:** Flag mixed-language/code-switched narration for human review.
- [ ] **FR-05:** Evaluate relevance, coverage, correctness, grade suitability, teaching quality and English clarity against the linked learning objective.
- [ ] **FR-06:** Reject or block approval for materially incorrect or misleading instruction regardless of aggregate score.
- [ ] **FR-07:** Mark transcript-unavailable or visual-dependent content as requiring manual review rather than treating it as verified.
- [ ] **FR-08:** Produce grade-level reports and a summary of broken, mismatched, unreviewed, approved and rejected links.
- [ ] **FR-09:** Store full transcript/review artefacts separately from curriculum JSON; keep only compact status/provenance references in canonical content where appropriate.

### Non-functional requirements

- [ ] **NFR-01:** Respect provider terms, copyright and rate limits; do not bypass access controls.
- [ ] **NFR-02:** Make the pipeline provider-independent and reproducible.
- [ ] **NFR-03:** Keep review evidence auditable and distinguish automated assessment from human approval.
- [ ] **NFR-04:** Do not claim a video was watched or verified unless evidence supports that claim.

## 6. UX, content and data

Potential pipeline stages: inventory → metadata → transcript acquisition → narration-language check → transcript/topic assessment → visual/manual review → approval/rejection → report and catalogue update.

Candidate transcript sources discussed include official YouTube metadata/caption APIs where authorized, third-party transcript providers and open-source transcript extraction where permitted. If transcript is unavailable, use a manual review path. Audio transcription from lawfully accessible media may be evaluated separately. Provider choice and implementation are not yet approved.

Proposed evaluation dimensions: topic relevance, concept coverage, correctness, grade suitability, teaching quality and spoken English clarity. Any numeric weights must be calibrated during readiness review; correctness failures are hard blockers.

## 7. Architecture and implementation constraints

- Create a provider-neutral adapter boundary for metadata and transcript retrieval.
- Keep large transcripts and evaluation artefacts in a separate report/artifact location, not in subject JSON.
- Store compact status, checked date, source and review references in canonical data only after the content schema is agreed.
- Do not treat YouTube search URLs as direct video recommendations.
- Record whether a video is source-listed, automated-review-pending, human-reviewed, approved, rejected or unavailable.

## 8. Acceptance criteria

- [ ] **AC-01:** An inventory report accounts for every Grade 6 and Grade 7 topic/chapter video reference with no silently omitted entries.
- [ ] **AC-02:** Each inventoried item has a stable identifier and source URL.
- [ ] **AC-03:** Narration language and subtitle language are represented separately where evidence is available.
- [ ] **AC-04:** English narration is required for approval; translated subtitles do not satisfy the requirement.
- [ ] **AC-05:** Mixed-language narration, unavailable transcripts and visually dependent instruction are flagged for human review.
- [ ] **AC-06:** Topic relevance and grade suitability are evaluated against the actual topic objectives, not title keywords alone.
- [ ] **AC-07:** Incorrect or misleading teaching cannot pass based on an aggregate score.
- [ ] **AC-08:** Every final status has a reason and evidence reference.
- [ ] **AC-09:** Existing discovery links remain labelled as discovery and are not presented as individually verified videos.
- [ ] **AC-10:** No copyrighted transcript/video content is copied into the public repo without permission.

## 9. Dependencies and risks

| Item | Type | Impact | Mitigation / owner |
| --- | --- | --- | --- |
| Provider API/terms | Dependency | Determines available metadata/transcripts | Verify current terms before selection |
| Transcript availability | Risk | Many videos may not expose usable transcripts | Manual review/fallback status |
| Visual explanations | Risk | Transcript may omit key teaching | Human visual review for flagged content |
| Automated scoring | Risk | AI can miss errors or language switches | Human approval for recommendations |

## 10. Open questions

| Question | Why it matters | Resolution / status |
| --- | --- | --- |
| Which transcript provider(s) are permitted and reliable? | Determines coverage and operating cost | Open |
| What review thresholds should be used? | Prevent arbitrary approval | Open |
| Which visual review method is proportionate? | Transcript cannot verify visual explanations | Open |
| Should the first run cover all links or a subject pilot? | Controls scope and turnaround | Open |

## 11. Implementation plan

- [ ] **TASK-01:** Audit resource schemas and inventory all Grade 6/7 links.
- [ ] **TASK-02:** Define report schema and verification statuses.
- [ ] **TASK-03:** Compare permitted metadata/transcript sources and document provider choice.
- [ ] **TASK-04:** Implement inventory and availability checks.
- [ ] **TASK-05:** Implement transcript/language checks and human-review flags.
- [ ] **TASK-06:** Implement topic/grade evaluation with hard correctness blockers.
- [ ] **TASK-07:** Generate reports and update canonical resource statuses after review.
- [ ] **TASK-08:** Validate representative videos across subjects and document limitations.

## 12. Validation plan and evidence

| Check | Expected result | Actual result | Status | Evidence |
| --- | --- | --- | --- | --- |
| Link inventory completeness | All Grade 6/7 video references accounted for | Not run | Not run | Pending |
| Narration-language evaluation | Correctly distinguishes English narration, subtitles and mixed speech | Not run | Not run | Pending |
| Topic relevance review | Recommendation teaches mapped topic | Not run | Not run | Pending |
| Correctness review | Materially wrong instruction is blocked | Not run | Not run | Pending |
| Provider compliance | Data retrieval follows provider terms | Not run | Not run | Pending |

## 13. Rollout, migration and compatibility

Start with an audit/report-only mode. Do not delete or replace existing links automatically. Update catalogue statuses only after review and preserve discovery links as discovery resources.

## 14. Decision history

| Date | Decision / change | Rationale |
| --- | --- | --- |
| 2026-12-09 | Captured English narration as the required video-language rule | English-medium learning requirement |
| 2026-12-09 | Captured as proposed P1 work | Video quality verification follows the core learning-loop pilot |

## 15. Completion review

- [ ] All acceptance criteria met or exceptions explicitly accepted.
- [ ] Validation evidence recorded.
- [ ] Docs and indexes updated.
- [ ] Backlog reconciled.
- [ ] Commit(s) linked.
- [ ] Known limitations and follow-ups recorded.

## Related work

- SDD process: `docs/spec-driven-development.md`
- Video resources: `docs/grade7-video-resources.md`
- Grade alignment audit: `docs/grade-6-7-alignment-audit.md`
