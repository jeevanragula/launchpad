# LP-EXAM-001 — Exam calendar and lifecycle completeness

> Status: Proposed  
> Priority: P1  
> Owner: TBD  
> Created: 2026-12-09  
> Updated: 2026-12-09  
> Target milestone: Exam calendar quality and coverage review

## 1. Context and problem

Launchpad already has exam/competition pathways and organiser-sourced calendar data, including a Grade 7–12 calendar. Grade 6 has a separate exam catalogue and research. The project must avoid implying that every grade has a complete, current calendar. Dates, registration windows, fees and eligibility are time-sensitive and must be grounded in organiser sources.

## 2. Goals and success measures

- Make relevant exams and competitions discoverable by grade, subject, type and eligibility.
- Make date/source confidence and verification freshness visible.
- Provide a clear lifecycle view where reliable official information exists.
- Identify coverage gaps, including Grade 6 calendar parity, without inventing dates.

## 3. Users and primary journey

Primary user: learner/parent exploring suitable competitions and exams. The user filters by grade and interest, reviews eligibility and dates, opens the official organiser source and tracks next steps.

## 4. Scope

### In scope

- Audit existing Grade 6 catalogue and Grade 7–12 event calendar for coverage, duplication and data quality.
- Define consistent event/pathway distinction and lifecycle statuses.
- Record official source, academic year, last verified date, grade/age eligibility and date confidence.
- Review filters and presentation for registration, upcoming events, completed events and dates not yet announced.
- Define how registration deadlines, application status, admit card, exam, result and follow-up milestones are represented when official information exists.
- Establish a repeatable annual verification process.

### Out of scope

- Claiming exhaustive coverage of every regional, private, school-specific or international competition.
- Inventing tentative dates or converting tentative months into confirmed dates.
- Providing registration or payment automation without a separate spec.
- Guaranteeing eligibility based only on grade when DOB, school nomination, subject or stage restrictions apply.

## 5. Requirements

### Functional requirements

- [ ] **FR-01:** Distinguish evergreen exam pathways from dated calendar events.
- [ ] **FR-02:** Each dated event records organiser/source URL, academic year, last verified date and date-confidence/status.
- [ ] **FR-03:** Eligibility is represented with its conditions and limitations, not a simplistic grade-only assertion.
- [ ] **FR-04:** Calendar supports grade, subject and event-type discovery.
- [ ] **FR-05:** Lifecycle milestones are represented only when supported by an official source.
- [ ] **FR-06:** Unannounced dates remain explicitly unannounced; tentative periods are not presented as confirmed dates.
- [ ] **FR-07:** Grade 6 coverage is audited against the existing Grade 6 exam catalogue and relevant organiser sources.
- [ ] **FR-08:** Every event has a stable ID and duplicate/invalid URL/date validation.
- [ ] **FR-09:** Time-sensitive data is reviewable and can be updated without changing application code.

### Non-functional requirements

- [ ] **NFR-01:** No fabricated dates, fees, eligibility or organiser claims.
- [ ] **NFR-02:** Official organiser sources take precedence over aggregators.
- [ ] **NFR-03:** UI communicates uncertainty and freshness honestly.
- [ ] **NFR-04:** Calendar data remains modular and canonical under `content/`.

## 6. UX, content and data

Current source of truth for Grade 7–12 calendar is `content/exams/india/grade-07-12/manifest.json`. Grade 6 exam research/catalogue currently lives separately under its legacy curriculum companion paths. Inspect schemas before proposing migration.

Proposed lifecycle: announced → registration open → registration closed → admit card/instructions published → exam scheduled/completed → result published. Not every organiser exposes every milestone. Include cancelled/postponed only when confirmed by the organiser.

## 7. Architecture and implementation constraints

- Preserve current exam pathway and calendar separation.
- Avoid moving Grade 6 companion folders as an incidental part of calendar work; any canonical path migration needs a separate atomic plan.
- Validate IDs, dates, URLs, grade ranges and source references.
- Keep organiser links visible and ensure event details can be traced to them.

## 8. Acceptance criteria

- [ ] **AC-01:** A documented audit compares Grade 6 and Grade 7–12 coverage and identifies what is and is not represented.
- [ ] **AC-02:** The UI and docs clearly state the limits of calendar completeness.
- [ ] **AC-03:** Every dated event has an official source or is explicitly marked with the available evidence limitation.
- [ ] **AC-04:** Confirmed, tentative, unannounced and historical dates are distinguishable.
- [ ] **AC-05:** Eligibility caveats are preserved and unsupported grade eligibility is not inferred.
- [ ] **AC-06:** Users can discover events by grade and relevant subject/type.
- [ ] **AC-07:** Registration and later lifecycle milestones are displayed only when verified.
- [ ] **AC-08:** Validators detect duplicate IDs, invalid dates, malformed URLs and invalid grade ranges.
- [ ] **AC-09:** A maintainer can update annual event data without changing UI code.
- [ ] **AC-10:** Local content validation, typecheck and build pass or limitations are recorded.

## 9. Dependencies and risks

| Item | Type | Impact | Mitigation / owner |
| --- | --- | --- | --- |
| Organiser notices | Dependency | Source for dates and eligibility | Prefer official links; record verification date |
| Grade 6 legacy layout | Dependency | Existing generator/validator paths | No partial path migration |
| Annual changes | Risk | Stale calendar information | Scheduled editorial review process |
| Eligibility complexity | Risk | Learner may infer they can enter | Preserve source caveats and age/DOB rules |

## 10. Open questions

| Question | Why it matters | Resolution / status |
| --- | --- | --- |
| Which grades are in the first calendar-completeness target? | Avoid claiming full grade coverage | Open |
| Should lifecycle tracking be informational only or parent-managed? | Affects persistence and UX scope | Open |
| How often should each organiser source be rechecked? | Defines freshness expectations | Open |
| Which event categories are required for the first release? | Defines coverage boundary | Open |

## 11. Implementation plan

- [ ] **TASK-01:** Audit existing exam schemas, calendar UI and Grade 6 catalogue.
- [ ] **TASK-02:** Produce coverage matrix by grade, organiser, event type and lifecycle data.
- [ ] **TASK-03:** Finalise event lifecycle/date-confidence model.
- [ ] **TASK-04:** Update validators and canonical event records.
- [ ] **TASK-05:** Update filters and lifecycle presentation.
- [ ] **TASK-06:** Document annual verification and coverage limitations.
- [ ] **TASK-07:** Run local checks and review representative events with official sources.

## 12. Validation plan and evidence

| Check | Expected result | Actual result | Status | Evidence |
| --- | --- | --- | --- | --- |
| Coverage audit | Gaps by grade and organiser are explicit | Not run | Not run | Pending |
| Event data validation | IDs, URLs, dates and grade ranges valid | Not run | Not run | Pending |
| Source review | Current claims trace to organiser evidence | Not run | Not run | Pending |
| UX review | Uncertainty and lifecycle states are understandable | Not run | Not run | Pending |

## 13. Rollout, migration and compatibility

Begin with a read-only audit and schema proposal. Keep existing calendar rendering compatible until the new data model is validated. Any Grade 6 canonical path migration must update generator, validators, runtime contracts and UI references atomically.

## 14. Decision history

| Date | Decision / change | Rationale |
| --- | --- | --- |
| 2026-12-09 | Captured as proposed P1 work | Existing calendar has uneven grade coverage and time-sensitive organiser data |

## 15. Completion review

- [ ] All acceptance criteria met or exceptions explicitly accepted.
- [ ] Validation evidence recorded.
- [ ] Docs and indexes updated.
- [ ] Backlog reconciled.
- [ ] Commit(s) linked.
- [ ] Known limitations and follow-ups recorded.

## Related work

- SDD process: `docs/spec-driven-development.md`
- Grade research: `docs/grade7-12-research.md`
- Grade alignment audit: `docs/grade-6-7-alignment-audit.md`
