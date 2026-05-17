export const demoMemories = [
  {
    type: "decision",
    source: "Architecture council, Feb 12",
    text: "We chose Postgres over MongoDB for the billing ledger because finance needed ACID transactions, monthly reconciliation, and easier audit exports. The tradeoff was slower schema iteration, accepted by Product.",
    tags: ["postgres", "mongodb", "billing", "decision", "audit"]
  },
  {
    type: "engineering_fix",
    source: "Incident INC-1842",
    text: "Checkout double-charged users when the Stripe webhook retried after a timeout. The fix was an idempotency key on payment_intent_id plus a unique database constraint on external_payment_id.",
    tags: ["stripe", "checkout", "double charge", "idempotency", "incident"]
  },
  {
    type: "client_history",
    source: "Client notes: Apex Retail",
    text: "Apex Retail prefers Friday executive summaries with three bullets: risk, customer impact, next owner. They hate raw Jira dumps and asked for plain-language status.",
    tags: ["apex", "client", "executive summary", "communication"]
  },
  {
    type: "workflow",
    source: "Release playbook",
    text: "For billing releases, support must receive the rollback checklist before launch, QA must verify tax calculations in CA and NY, and finance must approve reconciliation screenshots.",
    tags: ["billing", "release", "workflow", "rollback", "finance"]
  }
];

export const demoQuestions = [
  "Why did we choose Postgres instead of MongoDB for billing?",
  "What caused the checkout double-charge incident, and how did we fix it?",
  "How should I update Apex Retail without annoying them?",
  "What has to happen before we ship a billing release?"
];

export const starterMemory = `Source: Meeting notes, Growth + Engineering
Topic: Enterprise onboarding
Decision: We will not build custom SSO for every enterprise prospect. We will support SAML first because it covers the largest deals, keeps implementation reusable, and reduces support burden. Sales can promise OIDC later, but not this quarter.
Owner: Priya
Why it matters: This prevents one-off enterprise work from derailing the roadmap.`;

export const starterQuestion = "A new sales rep asks: can we promise custom OIDC this quarter for an enterprise deal?";
