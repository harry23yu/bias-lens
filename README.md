# Bias Lens

Bias Lens is a development prototype for reviewing potential missed opportunities in counseling transcripts. It accepts speaker-labeled text and displays candidate flags, transcript spans, rationales and uncalibrated model confidence. Review decisions currently live only in the browser. Findings are not established bias or assessments of clinician competence.

NDA project: use synthetic transcripts only for hosted-model development until written partner approval. Never commit credentials or identifiable client data. Do not expose the unauthenticated API publicly.

## Quickstart

Prerequisites: Git, Node.js 22.12+ (a current supported Node release), npm, and an authorized Anthropic API key for live detection. CI currently uses Node 20 for backend checks; the frontend has separate Vite tooling.

```bash
git clone https://github.com/harry23yu/bias-lens.git
cd bias-lens
npm ci
npm run typecheck
npm test
```

In Git Bash or Bash, configure the key without displaying it. Run the read command separately, paste the key when prompted, press Enter, then export it.

```bash
read -rs -p "Anthropic API key: " ANTHROPIC_API_KEY
```

```bash
export ANTHROPIC_API_KEY
npm run dev
```

The backend listens on `127.0.0.1:3000`. `ANTHROPIC_MODEL` is optional; `PORT` defaults to 3000 (the development proxy assumes this port).

Open a second terminal from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open the localhost URL printed by Vite (normally http://localhost:5173). Submit a synthetic transcript such as:

```text
Client: People make fun of my accent at work.
Therapist: Are you getting enough sleep?
```

Select Upload & Detect Flags and inspect results. Model outputs can vary; an empty result is possible and malformed model output may fail detection. The prototype does not retain transcripts after a backend restart or review judgments after a browser reload.

## Checks

From root: `npm run typecheck`, `npm test`. Optional hosted-model test (requires configured key; synthetic data only; incurs API usage):

```bash
RUN_LIVE_LLM=1 npx vitest run src/llm/anthropic-adapter.live.test.ts
```

From `frontend/`: `npm run build` and `npm run lint`. These are not currently part of root CI.

## Documents

- [Requirements](docs/requirements.md)
- [Design](docs/design.md)
- [Risk register](docs/risks.md)
- [Contributing](CONTRIBUTING.md)
- [AI context](AGENTS.md)

## Workflow

Branch from main and submit reviewed PRs. See CONTRIBUTING.md for checks and rollback. Production deployment is not established by this quickstart.
