# Contributing Guide

## Code of Conduct

Work respectfully; give feedback on work and process. Address conflicts directly within two working days, then with the team, then course staff. See team charter for norms and accommodations.

## Getting Started

Follow README.md for dependency installation and two-terminal local quickstart. Current stack is React/Vite/TypeScript and Express 5; PostgreSQL/Drizzle and Clerk are planned, not required for the prototype. Use synthetic data and keep API keys in environment variables.

## Branching & Workflow

Branch from main, use short-lived descriptive branches and submit a PR. No direct pushes or force-pushes to main. Keep changes focused and coordinate shared interface changes. Reconcile main before merge.

## Issues & Planning

Track work in GitHub Issues/project board with owner, short description and size (S/M/L); split larger tasks. PM triages at weekly meetings.

## Commit Messages

Use short imperative messages explaining the change; link issue numbers when available. Avoid committing generated artifacts, dependency directories, secrets or large binaries.

## Code Style, Linting & Formatting

Follow existing TypeScript style. Root `npm run typecheck`; frontend `npm run lint` and `npm run build`. Root lint/Prettier automation is not configured in the current package scripts.

## Testing

Run root `npm test` and `npm run typecheck`; run frontend build/lint for UI changes. Add or update tests for behavior changes. Use synthetic data only. Hosted-model tests are opt-in with a configured API key and may incur cost. See README.md.

## Definition of Done

A PR must have one approving teammate other than its author, applicable tests and type checks passing, no secrets or restricted data, and updated documentation. Review changes to schema, auth, deployment and migrations explicitly. This is team policy; enforcement and frontend CI remain to be verified.

## Contribution Norm

Each member lands an accepted contribution per sprint. Code lives in GitHub under the contributor's account; meeting notes, decisions and sprint records live in shared team storage; partner-facing material goes through the PM. Code is accepted after reviewed merge; other artifacts require teammate approval. Request specific review and record contribution evidence in sprint notes.

## Pull Requests & Reviews

Describe the change, rationale, test evidence, limitations and linked issue when available. Review within two working days. Check correctness, tests, confidentiality, documentation and shared contract compatibility. Squash noisy branches where appropriate. Do not merge with failed required checks.

## CI/CD

`.github/workflows/ci.yml` runs root npm ci, typecheck and test on every PR and pushes to main and harry. Frontend build/lint are local checks today. Verify branch protection and required checks with repository maintainer. Record a deliberate failing-test branch as safety-net evidence when performed.

## Security & Secrets

Never commit real transcripts, keys or identifiable information. Use synthetic examples. Do not expose unauthenticated local API publicly. Report suspected leaks immediately to team/AI coordinator, rotate compromised credentials, and notify partner as appropriate. Verify secret-scan enforcement and dependency audits; do not assume they run automatically.

## Documentation Expectations

Update living docs in the same PR when behavior or setup changes. Record significant decisions; keep risks in docs/risks.md only. Distinguish planned, implemented and verified work.

## Release Process

Team plan is sprint-end demo tags on main, with changelog in sprint notes. Verify tag availability before relying on it. Roll back by reviewed revert, passing checks and redeployment of previous known-good commit/tag when a target exists. Production deployment remains unverified.

## Support & Contact

Team questions via Discord; partner questions through PM; AI confidentiality questions through AI coordinator. See AGENTS.md.
