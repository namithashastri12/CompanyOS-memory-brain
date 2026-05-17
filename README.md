# CompanyOS Memory Brain

CompanyOS Memory Brain is a hackathon project for the Hindsight + cascadeflow challenge.

It solves a painful company problem:

> When employees leave, the company forgets why decisions were made, how bugs were fixed, what clients prefer, and how workflows actually run.

CompanyOS is an AI memory layer for companies. Employees capture meetings, decisions, engineering fixes, client history, and workflows. Later, anyone can ask natural questions and get answers grounded in remembered company context.

## What makes it fit the hackathon

### Hindsight memory is central

The product is memory.

The app demonstrates:

- retain: capture company knowledge
- recall: retrieve relevant memories when a question is asked
- reflect: store answer patterns so onboarding answers improve over time

In a production version, `src/memoryStore.js` becomes a server-side Hindsight adapter. Hindsight would store and semantically retrieve company memories across sessions, teams, and employees.

### cascadeflow runtime intelligence is visible

Every answer shows:

- query classification
- privacy/sensitivity route
- model choice
- cost estimate in Indian rupees, with USD equivalent in the audit detail
- latency estimate
- budget status
- audit trail

In production, `src/runtimeRouter.js` becomes the cascadeflow wrapper around real model calls.

## Demo story

1. A senior employee captures why the company chose SAML first instead of custom OIDC.
2. A new sales rep asks if they can promise custom OIDC this quarter.
3. The AI remembers the decision and gives a grounded answer instead of guessing.
4. Load the demo company and ask:
   - Why did we choose Postgres instead of MongoDB for billing?
   - What caused the checkout double-charge incident?
   - How should I update Apex Retail?
   - What happens before a billing release?
5. Show the cascadeflow audit trail proving the agent stayed cheap, routed safely, and cited memory.

## Run locally

From this folder:

```bash
node server.js
```

Open:

```text
http://localhost:4173
```

No install step is required. The project uses browser APIs and Node's built-in HTTP server.

## Deploy

Static hosts:

- Vercel: framework `Other`, build command blank, output directory `.`
- Netlify: build command blank, publish directory `.`
- GitHub Pages: deploy from repository root

Node hosts:

```bash
node server.js
```

## How to wire real Hindsight

Keep API keys on the server.

Recommended server routes:

- `POST /api/memory/capture`
- `POST /api/memory/recall`
- `POST /api/memory/reflect`

Environment variables:

```text
HINDSIGHT_BASE_URL=
HINDSIGHT_API_KEY=
HINDSIGHT_COLLECTION=companyos-memory-brain
```

Map the app behavior:

- Capture Memory button -> Hindsight retain
- Ask Brain -> Hindsight recall before generation
- After answer -> Hindsight reflect

## How to wire real cascadeflow

Move answer generation to the server and wrap the model calls with cascadeflow.

Use cascadeflow for:

- cheap model first
- approved private model for sensitive questions
- escalation only when no memory is found
- per-run budget enforcement
- audit logs for every routing decision

The current UI already renders the audit shape judges need to see.

## Submission checklist

- GitHub repository with clean code: this repo
- Live demo: deploy this static app
- Demo video: use `docs/demo-script.md`
- Article: use `docs/article.md`
- Social post: use `docs/social-post.md`
- Explanation of Hindsight/cascadeflow: included in this README and visible in the app
