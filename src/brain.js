import { RuntimeRouter } from "./runtimeRouter.js";
import { formatInr, formatUsd } from "./runtimeRouter.js";

export class CompanyBrain {
  constructor(memory) {
    this.memory = memory;
    this.router = new RuntimeRouter();
  }

  ask(question) {
    const memories = this.memory.recall(question);
    const runtime = this.router.plan(question, memories);
    const answer = composeAnswer(question, memories, runtime);
    const reflection = this.memory.reflect(question, answer);
    return { answer, memories, runtime, reflection };
  }
}

function composeAnswer(question, memories, runtime) {
  if (memories.length === 0) {
    return `I do not have a trusted company memory for this yet.

Best next action:
1. Ask the owner to paste the meeting note, ticket, client call summary, or postmortem.
2. Capture it as memory.
3. Ask again so the answer is grounded instead of guessed.

cascadeflow result: no memory hit, so the runtime escalated once and stayed ${runtime.withinBudget ? "inside" : "outside"} budget. Estimated cost: ${formatInr(runtime.cost)} (${formatUsd(runtime.cost)}).`;
  }

  const citations = memories
    .slice(0, 3)
    .map((memory, index) => `[${index + 1}] ${memory.source} (${memory.type})`)
    .join("\n");

  const facts = memories
    .slice(0, 3)
    .map((memory) => `- ${memory.text}`)
    .join("\n");

  const action = chooseAction(question, memories);

  return `I found ${memories.length} relevant company ${memories.length === 1 ? "memory" : "memories"}.

Answer:
${action}

What I remembered:
${facts}

Sources:
${citations}

Runtime:
The answer used ${runtime.route.length} cascadeflow-style decisions, cost ${formatInr(runtime.cost)} (${formatUsd(runtime.cost)}), saved ${runtime.saved}% versus premium-only routing, and used the ${runtime.risk} risk route.`;
}

function chooseAction(question, memories) {
  const text = `${question} ${memories.map((memory) => memory.text).join(" ")}`.toLowerCase();

  if (text.includes("oidc") || text.includes("sso") || text.includes("saml")) {
    return "Do not promise custom OIDC this quarter. Promise SAML support now, explain that OIDC is a later roadmap item, and tag Priya as owner before Sales commits anything unusual.";
  }

  if (text.includes("postgres") || text.includes("mongodb")) {
    return "We chose Postgres because billing needed ACID transactions, reconciliation, and audit exports. The right answer is to keep Postgres for the ledger unless finance signs off on a different audit model.";
  }

  if (text.includes("stripe") || text.includes("double")) {
    return "Check idempotency first. The previous double-charge issue came from webhook retries, and the durable fix was payment_intent_id idempotency plus a unique external_payment_id constraint.";
  }

  if (text.includes("apex")) {
    return "Send Apex Retail a plain-language Friday executive summary with exactly three bullets: risk, customer impact, and next owner. Do not send a raw Jira dump.";
  }

  if (text.includes("billing") && text.includes("release")) {
    return "Before shipping a billing release, give Support the rollback checklist, verify CA and NY tax calculations, and get Finance approval on reconciliation screenshots.";
  }

  return "Use the remembered source as the source of truth, cite it in the answer, and assign the named owner or team before making a commitment.";
}
