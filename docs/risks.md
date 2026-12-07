# Risks

Single project risk register. Last reviewed for proposed checkpoint revision: 2026-12-06. Rank 1 is highest. Owners retained from prior register where applicable; new assignments and dates require team confirmation.

| Rank | ID | Risk | Likelihood / impact | Owner | Mitigation / status |
|---|---|---|---|---|---|
| 1 | R-1 | Production target and approval not documented | High / High | John | Confirm with partner and course; local skeleton exists, deployment unverified |
| 2 | R-6 | Identifiable transcripts or credentials could enter external tools or Git; repository visibility must match NDA | Medium / Very high | Harry | Synthetic-only hosted model; confirm visibility and approvals; no public unauthenticated deployment |
| 3 | R-3 | Written AI-tool approvals not confirmed | High / High | Harry | Obtain written approval; synthetic or expressly approved data only within permitted tools |
| 4 | R-5 | Category scope and corpus terms remain unsettled | High / High | Harry with team | Obtain advisor review, licensing and labels; use synthetic examples meanwhile |
| 5 | R-7 | Classification agreement and precision/recall unmeasured | High / High | Whole team | Review annotation guide, label held-out examples, measure agreement and error rates |
| 6 | R-8 | Hosted model may produce malformed JSON or uncalibrated confidence; budget and real-data agreement unresolved | High / High | Harry | Strict validation, document failures, discuss structured outputs and confidence removal; synthetic only |
| 7 | R-2 | Backend CI exists and passes, but frontend checks and safety-net evidence remain incomplete | Medium / High | Da'meka | Add frontend checks, verify deliberate failure on a branch; local builds meanwhile |
| 8 | R-4 | Final partner stack and contract requirements not confirmed | Medium / High | John | Confirm auth, persistence, OpenAPI and deployment requirements |
| 9 | R-9 | Review enforcement and rollback execution not independently verified | Medium / High | Da'meka | Confirm settings, reviews, tags and rollback procedure |
| 10 | R-10 | Frontend dependency audit reported one critical and one low vulnerability during local testing | Medium / High | Da'meka (proposed) | Re-run audit on final commit; review fixes and rebuild before deployment |
| 11 | R-11 | Browser judgments disappear and stale flags may remain after failed analysis | Medium / High | Da'meka (proposed) | Fix and test review state; avoid production use until addressed |

## External prerequisites

| Prerequisite | Needed for | Who asked / when | Status |
|---|---|---|---|
| Production target and account owner | Checkpoint deployment | John; actual request date unconfirmed | Pending confirmation |
| Written AI-tool approval | Partner materials | Harry; prior target Oct 15, request date unconfirmed | Pending confirmation |
| Stack/OpenAPI confirmation | Handoff compatibility | John; request date unconfirmed | Pending confirmation |
| Corpus license/consent | Evaluation | Requester/date unconfirmed | Pending |
| Category scope approval | Annotation and evaluation | Team; date unconfirmed | Provisional CMO focus |
| Hosted-model budget and real-data agreement | Authorized usage | Harry/partner; date unconfirmed | Key access demonstrated locally; budget/real-data approval unconfirmed |
| Auth/database/hosting accounts | Production | Requester/date unconfirmed | Not established |
| NDA repository visibility approval | Access | Requester/date unconfirmed | Verify public visibility is permitted |

## Staging and rollback

Backend CI runs on PRs and main pushes. Local synthetic runs provide a development check; no approved staging/production environment has been verified. Team policy requires one approving teammate; confirm enforcement and explicit review for schema, auth, deployment and migrations. Rollback: submit a reviewed revert of the offending PR, rerun checks, and redeploy the previous known-good commit/tag once deployment exists. No rollback drill or release tag is claimed here.
