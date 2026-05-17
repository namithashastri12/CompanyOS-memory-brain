const PRICES = {
  "local-keyword-recall": 0,
  "groq-fast-synthesis": 0.00018,
  "approved-private-model": 0.0007,
  "premium-reasoner": 0.0022
};

export const USD_TO_INR = 94.3;

export function formatInr(usd) {
  return `₹${(usd * USD_TO_INR).toFixed(2)}`;
}

export function formatUsd(usd) {
  return `$${usd.toFixed(4)}`;
}

export class RuntimeRouter {
  constructor({ budget = 0.005 } = {}) {
    this.budget = budget;
  }

  plan(question, memories) {
    const sensitive = /salary|layoff|termination|legal|lawsuit|secret|api key|password|ssn|personal data/i.test(question);
    const strategic = /why|decision|roadmap|client|contract|pricing|enterprise/i.test(question);
    const grounded = memories.length > 0;
    const route = [];

    route.push(step("query-classifier", "local-keyword-recall", "Classify question and retrieve memory before spending tokens."));

    if (sensitive) {
      route.push(step("privacy-gate", "approved-private-model", "Sensitive company data detected; use approved private route and redact audit text."));
    } else if (grounded && strategic) {
      route.push(step("grounded-answer", "groq-fast-synthesis", "Relevant memories found; use fast synthesis with citations."));
    } else if (grounded) {
      route.push(step("simple-answer", "local-keyword-recall", "Answer can be assembled from memory snippets without escalation."));
    } else {
      route.push(step("uncertain-answer", "premium-reasoner", "No memory found; escalate once to produce safe next steps and ask for source material."));
    }

    route.push(step("quality-check", grounded ? "local-keyword-recall" : "groq-fast-synthesis", "Verify answer cites memory or clearly states the knowledge gap."));

    const cost = route.reduce((sum, item) => sum + item.cost, 0);
    const baseline = route.length * PRICES["premium-reasoner"];
    return {
      route,
      cost,
      costInr: cost * USD_TO_INR,
      saved: Math.round((1 - cost / baseline) * 100),
      risk: sensitive ? "private" : "low",
      withinBudget: cost <= this.budget
    };
  }
}

function step(name, model, reason) {
  const latency = {
    "local-keyword-recall": 45,
    "groq-fast-synthesis": 290,
    "approved-private-model": 650,
    "premium-reasoner": 980
  };
  return {
    name,
    model,
    reason,
    cost: PRICES[model],
    latencyMs: latency[model]
  };
}
