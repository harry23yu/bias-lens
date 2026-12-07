# AGENTS.md

Owner: Harry (AI Coordinator). Context for AI tools and contributors. Other AI context files should point here rather than duplicate instructions.

## Project

Bias Lens is an OSU capstone prototype for reviewing potential missed opportunities in counseling transcripts. It supports reflection, not judgments of clinician competence or intent. Text-only, post-session; never for employment or licensure decisions.

## Source of truth

Read these before changing code; update relevant docs in the same PR if code and docs disagree.

- `docs/requirements.md`: scope, acceptance criteria, constraints and open questions.
- `docs/design.md`: current architecture, data model, API and deployment decisions.
- `docs/risks.md`: single risk register and external prerequisites.
- `README.md`: clean-clone quickstart and checks.
- `CONTRIBUTING.md`: workflow, review, contribution and release rules.

## Code layout

- `src/turns.ts`: transcript parser.
- `src/api/`: Express routes and in-memory store.
- `src/llm/`: provider-independent interface, fake and Anthropic adapters.
- `src/categories.ts`, `src/flags/`: category configuration and output validation.
- `frontend/`: React/Vite review interface.
- `docs/Classification/`, `docs/Model_Docs/`: classification research and draft instructions.

Database, auth, local LLM and evaluation pipeline remain planned; do not describe them as implemented. See design for current status.

## Conventions

Branch from main, preserve teammates' code where possible, request review, run applicable checks in README and avoid unapproved dependencies. AI-generated code needs the same testing and review as other code. Do not change shared contracts without coordinating. Do not invent test results, approvals or deployment evidence.

## Confidentiality boundary (NDA)

General programming questions, public documentation and own code without restricted data or credentials may be used with external tools. Partner-provided materials and meeting content require approved tools. Never paste real or identifiable counseling transcripts, client information or credentials into AI tools or commit them. Hosted model development uses synthetic transcripts only until written approval. Ask the AI coordinator when uncertain; report suspected confidentiality incidents immediately.

## Approved AI tools

Written approval is not confirmed in this revision. Harry must verify permitted tools and data types with partner and update this section. Do not treat discussion of a tool as approval. Confirm repository visibility against NDA requirements.
