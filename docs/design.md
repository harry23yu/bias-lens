# Design

Status: Fall week 10 local development prototype, based on main `96e22d8089fd28ff438937b9f76b356c7e516737`. PR #11 is pending; update this document if merged.

## Context

Bias Lens helps supervisors and trainees review potential missed opportunities in speaker-labeled counseling transcripts. Flags are candidates for human review, not determinations of bias or intent. Development uses synthetic data only for the hosted model.

## Implemented architecture

```text
Browser: React + Vite + TypeScript
    | HTTP /api (Vite development proxy)
    v
Express 5 API (127.0.0.1:3000)
    |-- splitTurns --> MemoryStore
    |-- LlmAdapter --> AnthropicAdapter --> hosted Claude API
    |-- validateFlags --> MemoryStore
    v
Transcript highlights, rationale, confidence, reviewer controls
```

| Component | Location | Status |
|---|---|---|
| UI and review state | frontend/src/App.tsx | Implemented; in-memory browser state |
| API client | frontend/src/api/transcriptAPI.ts | Implemented; Vite proxy |
| Server and routes | src/server.ts, src/api/app.ts | Implemented; Express 5 |
| Transcript parsing | src/turns.ts | Implemented |
| Model interface and adapters | src/llm/ | Provider-independent interface, fake and Anthropic adapters |
| Category configuration | src/categories.ts | One placeholder CMO category on main |
| Flag validation | src/flags/validate.ts | Implemented |
| Storage | src/api/store.ts | In-memory only |
| Database, auth, local model | — | Not implemented |

## Interfaces and contracts

Input is plain text with one `Speaker: message` line per turn. API accepts JSON bodies up to 1 MB.

| Endpoint | Request | Successful response |
|---|---|---|
| POST /transcripts | `{ "text": "Client: ...\nTherapist: ..." }` | 201, `{id, turnCount}` |
| POST /transcripts/:id/detect | Stored transcript ID | 200, `{flags}` |
| GET /transcripts/:id/flags | Stored transcript ID | 200, `{flags}` |

Malformed upload returns 400; unknown transcript returns 404; invalid flag fields return 502. Other internal errors return 500; upstream 4xx errors may propagate. The frontend proxies `/api` to the backend with the prefix removed.

`LlmAdapter.detect({turns, categories})` returns raw flags: `turnIndex`, `start`, `end` (exclusive), `category`, `confidence` (0–1), `rationale`. Validation checks the fields against the transcript and category configuration, copies the text from the transcript and records the detector label. Valid empty arrays are allowed. A valid span does not prove the classification is clinically correct.

## Data model

`TranscriptRecord` contains UUID, original text, parsed turns and flags. Turns have index, speaker and text. Records live in an in-memory map and disappear on server restart. Review judgments contain a flag key, status and annotation in React state only; reload/reanalysis may reset them. No persistent evaluation dataset or reviewer identity exists yet.

## Model and classification

Main uses `AnthropicAdapter` with `ANTHROPIC_API_KEY`, optional `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`), and a prompt containing categories, numbered turns and JSON format instructions. The parser accepts bare JSON arrays or fenced JSON. Additional prose can cause parsing failure. The current category description is a placeholder.

PR #11 proposes loading the version-controlled CMO Markdown system prompt and replacing the placeholder definition while retaining the existing response contract. It includes synthetic development checks; it is not yet on main at the referenced commit. The broader scope requires advisor feedback. Confidence removal and separate client/therapist evidence spans are proposed future decisions, not implemented.

## Deployment and safety

Current verified shape is local development: Vite frontend and loopback Express backend. A hosted model API is not equivalent to deploying our application. Production target and account ownership are unconfirmed in this document; team must record the approved target and evidence or mark milestone unmet. Do not expose the unauthenticated API publicly. Use synthetic data, server-side environment variables, and no committed credentials.

CI runs root dependency installation, type checking and tests on PRs and main pushes. Frontend build/lint are separate local commands and not in the current workflow. See risks for verification and rollback gaps.

## Decisions deferred and open technical questions

- Partner-approved hosting, authentication, database schema and OpenAPI client generation.
- Local model integration, baseline detector and formal evaluation plan.
- Advisor agreement on classification scope, ambiguous cases and agreement threshold.
- Reliable JSON output, token/context limits, and handling stale flags after failed detection.
- Whether confidence should be removed and evidence spans independently validated.
- Persistence, data retention, logging and access controls before any real-data use.
