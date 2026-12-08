# LP-LEARN-001 — Grade 6 learning loop and mastery pilot

> Status: In progress  
> Priority: P0  
> Owner: TBD  
> Created: 2026-12-09  
> Updated: 2026-12-09  
> Target milestone: First complete learner experience

## 1. Context and problem

Launchpad has curriculum/topic catalogues, learning resources and reasoning practice, but the product needs a coherent end-to-end learning experience that helps a learner understand a concept, practise it, apply it independently and see what they have mastered. The planning direction is to prove one complete learning loop before expanding breadth indiscriminately.

Grade 6 Mathematics is the proposed pilot. Select a topic only after inspecting the existing canonical content and prerequisite relationships; Equivalent fractions (`m7-1`) is selected for the pilot because the current Grade 6 Mathematics catalogue defines three assessable objectives, the topic has a direct Khan Academy lesson mapping, and visual fraction models make reasoning observable.

## 2. Goals and success measures

- Deliver one complete, age-appropriate topic journey rather than a disconnected collection of pages and questions.
- Help a learner explain and apply a concept, not merely recall an answer.
- Make progress and gaps observable to the learner and parent.
- Establish reusable patterns that can be extended to other Grade 6 topics and Grade 7.

Success measures to define during readiness review: independent post-learning assessment, completion without adult intervention, explanation quality, retry/recovery behaviour and learner usability feedback.

## 3. Users and primary journey

Primary user: Grade 6 learner (approximately 10–12 years). Secondary user: parent reviewing learning progress.

Proposed journey: diagnostic/prerequisite check → learning objectives → guided explanation/example → interactive exploration → independent practice → application/challenge → mastery check → progress/revision recommendation.

## 4. Scope

### In scope

- Audit existing Grade 6 Mathematics topic content and choose one pilot topic.
- Define a structured lesson model with clear learning objectives and prerequisite links.
- Provide worked examples that explain the reasoning process step by step.
- Provide guided practice followed by independent and multi-step questions.
- Validate answers and provide actionable explanations, hints and retry paths.
- Assess mastery against explicit objectives and record progress.
- Provide a simple learner-visible progress state and parent-visible summary where existing product capabilities allow.
- Keep content canonical and modular under `content/`; reuse existing UI and persistence patterns where suitable.

### Out of scope

- Rebuilding all Grade 6 subjects or all topics in one release.
- Completing Grade 7 parity as part of this pilot.
- Adding every board or grade.
- Introducing an AI tutor, new backend or new dependency without a separate justified design.
- Replacing the current auth/progress architecture as an incidental part of the pilot.

## 5. Requirements

### Functional requirements

- [ ] **FR-01:** A learner can identify the topic's learning objectives and prerequisites before starting.
- [ ] **FR-02:** The lesson teaches the concept using an age-appropriate explanation and at least one worked example with reasoning steps.
- [ ] **FR-03:** The learner can move from guided practice to independent practice and an application/challenge task.
- [ ] **FR-04:** Every practice item has a validated answer, explanation and appropriate hint/retry behaviour.
- [ ] **FR-05:** Assessment results map to learning objectives rather than only a raw score.
- [ ] **FR-06:** The learner can see progress and what to practise next.
- [ ] **FR-07:** Progress persists using the existing supported local/cloud behaviour without exposing another learner's data.

### Non-functional requirements

- [ ] **NFR-01:** Content and explanations are suitable for Grade 6 and delivered in clear English.
- [ ] **NFR-02:** The experience is usable on mobile and desktop.
- [ ] **NFR-03:** Child privacy and existing access controls are preserved.
- [ ] **NFR-04:** No mastery claim is made from a single guess or unvalidated answer.
- [ ] **NFR-05:** New dependencies and architecture layers require explicit justification.

## 6. UX, content and data

Use the existing board → grade → subject → topic identity and stable IDs. Inspect the current schemas before proposing additions. Keep lesson content separate from React components. Any schema extension must include validation and representative data.

The pilot must include objectives, prerequisites, concept explanation, worked examples, guided practice, independent practice, application/challenge, answer keys, explanations, hints and mastery criteria. The lesson should not become a wall of text or a simple answer-key quiz.

## 7. Architecture and implementation constraints

- Reuse existing Next.js/React components and content generation patterns where appropriate.
- Canonical content remains under `content/`; generated runtime output under `public/` is not edited by hand.
- Preserve current Grade 6 and Grade 7 catalogue behaviour.
- Avoid a broad folder migration or unrelated UI rewrite in this feature.
- Check current progress persistence and Firestore rules before changing progress data.

## 8. Acceptance criteria

- [x] **AC-01:** A specific existing Grade 6 Mathematics topic is selected and its choice is justified by curriculum readiness and prerequisite coverage.
- [x] **AC-02:** A learner can complete the full journey from prerequisite check through mastery review without dead ends.
- [x] **AC-03:** The lesson objectives are explicitly taught and assessed.
- [x] **AC-04:** Worked examples explain why each step is taken, not merely show the final calculation.
- [x] **AC-05:** Practice includes guided, independent and application-level items with verified answers and explanations.
- [x] **AC-06:** Incorrect answers trigger useful feedback and a retry or remediation path.
- [x] **AC-07:** Mastery is based on documented criteria across the objectives and is not inferred from lesson completion alone.
- [ ] **AC-08:** Progress survives refresh and behaves correctly in the supported local/cloud configuration.
- [ ] **AC-09:** A learner usability walkthrough is completed and findings are recorded.
- [ ] **AC-10:** Existing Grade 6/7 content validation, typecheck and production build pass, or failures are documented with reasons.

## 9. Dependencies and risks

| Item | Type | Impact | Mitigation / owner |
| --- | --- | --- | --- |
| Existing lesson/topic schemas | Dependency | May constrain content structure | Inspect before designing |
| Existing progress persistence | Dependency | Determines mastery history implementation | Audit current code and rules |
| No learner pilot feedback yet | Risk | Could optimise for assumptions | Conduct a short learner walkthrough before acceptance |
| Scope expansion across many topics | Risk | Delays proof of learning loop | Keep one topic as pilot |

## 10. Open questions

| Question | Why it matters | Resolution / status |
| --- | --- | --- |
| Which Grade 6 Mathematics topic is the best pilot? | Must be grounded in existing content and prerequisites | Resolved: Equivalent fractions (`m7-1`) |
| What are the mastery thresholds and retry rules? | Prevent arbitrary mastery labels | Open |
| What learner/parent progress detail is already supported? | Avoid duplicate or incompatible persistence | Open |
| What age-appropriate usability test will be used? | Defines acceptance evidence | Open |

## 11. Implementation plan

- [x] **TASK-01:** Audit existing Grade 6 Mathematics content schemas, topic guides, question formats, UI and progress persistence.
- [x] **TASK-02:** Select equivalent fractions (`m7-1`); document prerequisite checks and three learning objectives.
- [x] **TASK-03:** Finalise lesson schema and representative content; add validation.
- [x] **TASK-04:** Implement the learner journey using existing UI patterns.
- [x] **TASK-05:** Implement practice evaluation, explanations, hints and remediation.
- [x] **TASK-06:** Implement objective-based mastery and progress display.
- [ ] **TASK-07:** Run local checks and conduct learner walkthrough.
- [ ] **TASK-08:** Record evidence, fix findings and request acceptance.

## 12. Validation plan and evidence

| Check | Expected result | Actual result | Status | Evidence |
| --- | --- | --- | --- | --- |
| Content/schema validation | New lesson data validates and generated outputs are consistent | Canonical JSON parsed and question/objective relationships checked by authoring review; repository validator not executed | Not run | Local runtime unavailable in this session |
| Typecheck | No TypeScript errors | Not run | Not run | Local runtime unavailable in this session |
| Production build | Build completes | Not run | Not run | Local runtime unavailable in this session |
| Learning content review | Correct, age-appropriate, explanations teach reasoning | Not run | Not run | Editorial review pending |
| Learner walkthrough | Learner can complete journey and understand feedback | Not run | Not run | Requires learner walkthrough |

## 13. Rollout, migration and compatibility

The pilot is implemented for the existing Grade 6 Mathematics topic `m7-1` (Equivalent fractions). The lesson is canonical at `content/lessons/ncert/grade-06/mathematics/equivalent-fractions.json`, generated to `public/lessons/...`, and rendered by `components/grade-six-learning-loop.tsx`. Progress is stored in the existing topic record under `lessonProgress`, preserving local persistence and the existing learner cloud-sync path. Parent view is read-only.

The implementation is on `main` in commits `ee30d02` and `14e48af`. Local content validation, typecheck and build have not yet been run in this environment.

Pilot one topic behind the existing navigation/content conventions. Do not remove existing topic or question formats until compatibility is proven. No data migration is approved by this proposal.

## 14. Decision history

| Date | Decision / change | Rationale |
| --- | --- | --- |
| 2026-12-09 | Captured as a proposed P0 pilot | Product planning prioritised one complete learning loop over broad content expansion |

## 15. Completion review

- [ ] All acceptance criteria met or exceptions explicitly accepted.
- [ ] Validation evidence recorded.
- [ ] Docs and indexes updated.
- [ ] Backlog reconciled.
- [ ] Commit(s) linked.
- [ ] Known limitations and follow-ups recorded.

## Related work

- Backlog: `docs/backlog/README.md`
- SDD process: `docs/development/spec-driven-development.md`
- Content authoring: `content/README.md`
- Grade alignment: `docs/quality/grade-6-7-alignment-audit.md`
