# Requirements

Status: Fall week 10, local development prototype. This revision describes main at `96e22d8089fd28ff438937b9f76b356c7e516737`; PR #11 is pending review. Update status if it merges before the checkpoint.

## Problem statement

Clinical supervisors and trainees need a way to review specific moments in counseling transcripts rather than relying exclusively on recollection. Bias Lens surfaces potential missed opportunities for reflection, not definitive judgments of bias, intent, or clinician competence. Users are clinical supervisors, trainees and mental health professionals.

## Functional requirements

| ID | Requirement | Acceptance criterion / evidence | Status |
|---|---|---|---|
| FR-1 | Parse speaker-labeled text | `splitTurns` splits speaker-prefixed lines into turns and rejects malformed lines; API test stores transcript and returns ID and turn count | Implemented |
| FR-2 | Speaker-turn metrics | Define computable metrics and verify against hand-calculated samples; interruption and talk-time cannot reliably be measured from untimed text | Deferred; scope needs agreement |
| FR-3 | Rule-based baseline | Positive and negative labeled examples produce expected rule outputs | Planned; confirm whether still required |
| FR-4 | Provider-independent classifier | `FakeAdapter` returns configured flags and records request; Anthropic adapter tests verify request and parsing; API tests verify adapter receives turns and categories | Implemented interface and hosted adapter; local provider not implemented |
| FR-5 | Review flags, rationale, confidence, decisions and annotations | Reviewer can select a flag and accept, reject or annotate it; persistence on reload remains required for full completion | Partial: browser state only; confidence uncalibrated |
| FR-6 | Store judgments for evaluation | Each stored judgment identifies transcript, flag, reviewer and decision | Planned |
| FR-7 | Evaluate detectors with human labels | Precision and recall match hand-calculated results on a labeled test set | Planned |
| FR-8 | Error analysis and limitations | Report names categories, errors and limits of use | Planned |
| FR-9 | Authenticated access | Unauthenticated access to protected endpoints is rejected | Not implemented; local only |
| FR-10 | Annotation guidelines and agreement | Definitions and positive, negative and ambiguous cases reviewed; agreement measured and threshold agreed | Draft classification materials exist; agreement not measured |
| FR-11 | Validate model output | `validateFlags` accepts valid flags, derives text from transcript and rejects invalid spans, categories, confidence and empty rationales; API returns 502 for invalid flags | Implemented |
| FR-12 | Apply CMO-specific classification instructions | Mock request confirms system prompt is supplied; synthetic positive/negative live examples test behavior | Pending PR #11; not on current main |

CI test references above are in `src/turns.test.ts`, `src/api/app.test.ts`, `src/flags/validate.test.ts`, `src/llm/fake-adapter.test.ts` and `src/llm/anthropic-adapter.test.ts` as applicable. Live tests are opt-in, not routine CI.

## Non-functional requirements

- Privacy: synthetic transcripts only for hosted-model development until written partner approval; never commit real transcripts, identifiable data or credentials.
- Reliability: reject invalid model output; do not present findings as established bias. Model confidence is currently an uncalibrated output, not a measured probability.
- Maintainability: keep provider-specific logic in adapters; document the implemented API and setup.
- Reproducibility: install locked dependencies and run type checks and tests from a clean clone; future evaluation must have a documented command and labeled dataset.
- Access control: do not expose the unauthenticated development API outside the local machine.

## Constraints

- Partner-requested stack recorded at checkpoint 1: React/Vite/TypeScript, Express 5, PostgreSQL/Drizzle, Clerk, OpenAPI 3.1 and generated client. Confirm outstanding stack requirements with partner; database, auth and generated client are not implemented.
- Text only, post-session only; no employment, licensure or individual clinician evaluation use.
- Corpus access subject to written license/consent terms. Real-data pilots require partner approval and applicable agreements; partner materials only in approved tools.
- NDA/IP obligations apply. GitHub currently reports public repository visibility; confirm this is permitted and correct if necessary.
- Fall week 10 deployment milestone and winter handoff timeline are course constraints.

## Success metrics

- Synthetic transcript can be submitted, analyzed and reviewed end to end.
- Advisor-reviewed annotation guideline and reported inter-annotator agreement; threshold TBD.
- Held-out human labels and per-category precision/recall, including errors and limitations.
- Partner can reproduce the build and run the approved deployment from documented instructions.

## Non-goals

No audio/video, real-time counseling analysis, clinical diagnosis, employment/licensure decisions or real client data in this development prototype.

## Open questions

- Confirm production target, owner and approval path.
- Confirm broader physical/personality characteristic scope and evaluation criteria with advisors.
- Decide whether rule-based baseline and speaker metrics remain in scope.
- Decide whether to remove numerical confidence and independently validate client and therapist evidence spans (proposed, not implemented).
- Confirm corpus permissions, AI tool permissions, model budget, final stack and authentication/persistence requirements.
