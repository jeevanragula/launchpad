# Project decisions

This file records accepted cross-project product and engineering decisions. Proposals are tracked in specs and are not binding until explicitly accepted.

## Decision log

### DEC-001 — Repository is the source of truth for requirements

- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Project decisions and requirements were spread across chat conversations, making it easy to lose scope and acceptance details.
- **Decision:** Durable requirements, accepted decisions, priorities, open questions and validation evidence must be recorded in the Launchpad repository. Chat is a discussion/work interface, not the canonical record.
- **Rationale:** Maintainers can recover context, review changes and continue work without depending on conversation history.
- **Consequences:** Use the SDD workflow in `docs/spec-driven-development.md`; maintain specs, backlog and this decision log.
- **Related:** [SDD process](../development/spec-driven-development.md)

### DEC-002 — Direct-to-main working convention and no Actions execution

- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** The project owner has specified a direct repository workflow.
- **Decision:** When implementation is requested, push changes directly to `main`; do not create pull requests unless explicitly requested. Do not dispatch or run GitHub Actions as part of this workflow.
- **Rationale:** Keep the requested workflow lightweight and predictable.
- **Consequences:** Use local validation, report exact checks and outcomes, and be transparent when a check cannot be run.

### DEC-003 — Learning product should teach understanding, not just present content

- **Date:** 2026-12-09
- **Status:** Accepted as product principle
- **Context:** Launchpad should help learners understand subjects and build independent problem-solving ability, rather than merely reproduce textbook chapter lists.
- **Decision:** Learning experiences should prioritise conceptual explanations, reasoning, guided-to-independent practice, application and evidence of mastery. NCERT/CBSE is the first populated curriculum, not the only intended board.
- **Rationale:** The product goal is durable subject understanding and transferable skills.
- **Consequences:** Feature specs must include learning outcomes and assessment quality. Board expansion must preserve source/version provenance and must not imply unverified equivalence.

### DEC-004 — English narration for linked educational videos

- **Date:** 2026-12-09
- **Status:** Accepted as content requirement
- **Context:** The intended video-learning experience is for English-medium learners.
- **Decision:** Linked educational videos intended as learning recommendations must have English spoken narration. English subtitles on non-English narration do not satisfy this requirement. Indian English is acceptable; mixed-language narration should be flagged for review.
- **Rationale:** Spoken instruction must match the intended medium of learning.
- **Consequences:** Video validation must distinguish narration language from subtitle language. This does not remove Hindi or Sanskrit from curriculum subject coverage.
- **Related:** [LP-VIDEO-001](../specs/active/LP-VIDEO-001-video-verification.md)

## Adding a decision

Add a new numbered record with date, status, context, decision, rationale, consequences and related spec links. Do not silently overwrite a prior decision; add a superseding decision and link the old one.
