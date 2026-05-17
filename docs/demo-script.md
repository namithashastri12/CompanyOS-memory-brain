# Demo Video Script

Target length: 75 to 90 seconds.

## Opening

"When employees leave a company, the company loses memory: why decisions were made, how bugs were fixed, what clients prefer, and how workflows actually run. I built CompanyOS Memory Brain: ChatGPT for company memory."

## Scene 1: Capture memory

Show the left panel.

Say:

"A senior employee pastes a meeting note. This one says we support SAML first, not custom OIDC this quarter, because custom enterprise work would derail the roadmap."

Click **Capture Memory**.

## Scene 2: Ask as a new employee

Show the right panel.

Ask:

```text
A new sales rep asks: can we promise custom OIDC this quarter for an enterprise deal?
```

Click **Ask Brain**.

Say:

"The answer is grounded in remembered company context. It does not hallucinate policy. It says not to promise OIDC this quarter and explains the source."

## Scene 3: Load richer company memory

Click **Load demo company**.

Ask:

```text
Why did we choose Postgres instead of MongoDB for billing?
```

Click **Ask Brain**.

Say:

"Now it recalls a past architecture decision: billing needed ACID transactions, reconciliation, and audit exports."

## Scene 4: Runtime intelligence

Point to the cascadeflow audit panel.

Say:

"cascadeflow-style runtime intelligence decides when to use cheap recall, fast synthesis, a private model for sensitive questions, or escalation when memory is missing. Every decision shows cost, latency, and routing rationale."

## Closing

"This is practical because every company has knowledge trapped in meetings, tickets, Slack threads, and people’s heads. CompanyOS turns that into searchable, auditable AI memory."
