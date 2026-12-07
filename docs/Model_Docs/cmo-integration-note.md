# Provisional CMO prompt integration

The Anthropic adapter loads `docs/Classification/cmo-system-prompt-v0.1.md` relative to its own module on each CMO request and sends it as the system parameter. Other categories retain their previous behavior. Keep the Markdown file available alongside the source tree when running the application.

The existing RawFlag schema, validator, API routes, server, storage and frontend are unchanged. A supported or concretely evidenced ambiguous potential CMO produces a flag anchored to the therapist response. The rationale identifies the earlier client cue by turn number and quotation and explains any meaningful uncertainty. The client cue is not independently validated under the existing contract. No supported concern or insufficient evidence produces no flag; an empty array does not establish absence of bias. Malformed model replies remain errors.

For synthetic development, the working scope includes meaningful physical, personality, cultural, identity-related and other personal characteristics, consistent with the broader provisional definition in the annotation guideline. A neutral mention is insufficient. This is a working scope choice, not advisor approval or a claim that the conventional MCO construct includes every personal characteristic. Confirm the boundary with advisors; existing provisional example labels and scope-review markers remain unchanged.

## Proposed follow-up decisions for team discussion

1. Remove model-generated numerical confidence from the API and frontend: it has not been calibrated or validated. This PR retains the existing required field for compatibility, and the prompt treats it only as a subjective estimate, not a probability of correctness. Existing frontend presentation remains unchanged and may mislead if interpreted as a probability.
2. Add a separately structured, independently validated client-cue span alongside the therapist response, with source-derived quotations. This requires coordination across the adapter interface, validator, tests, API and frontend.

The existing requirements remain in force pending team agreement. The annotation guideline and research notes describe the broader design and unresolved decisions; this note records the narrower implementation chosen for this sprint. No evaluation examples are injected into the prompt.

## Verification

Run `npm run typecheck` and `npm test`. Mock-client tests check prompt transmission, category isolation and compatibility with the existing validator. The opt-in live tests preserve the original smoke-test scenario and add four provisional positive/negative checks. With an authorized API key, run `RUN_LIVE_LLM=1 npx vitest run src/llm/anthropic-adapter.live.test.ts` (five requests; charges may apply). Use synthetic transcripts only; never commit credentials or log real transcripts.

Prior live testing of a different, evidence-first contract identified intermittent extra prose before an empty JSON array. This prompt explicitly forbids such prose; the original parser is unchanged. Retest this narrower implementation before claiming the formatting issue is resolved. These checks are not formal accuracy evaluation or independent clinical validation.
