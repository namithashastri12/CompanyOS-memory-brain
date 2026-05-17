const KEY = "companyos.memory.brain";
const HISTORY_KEY = "companyos.memory.history";

export class CompanyMemory {
  constructor(storage = window.localStorage) {
    this.storage = storage;
  }

  capture({ type, text, source = "Manual capture", tags = [] }) {
    const memory = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      type,
      source,
      text: text.trim(),
      tags: normalizeTags(tags.length ? tags : extractTags(text))
    };

    this.storage.setItem(KEY, JSON.stringify([memory, ...this.all()].slice(0, 80)));
    this.record("Captured memory", `${memory.source}: ${memory.text}`);
    return memory;
  }

  recall(question) {
    const queryTerms = extractTags(question);
    return this.all()
      .map((memory) => ({
        ...memory,
        score: score(memory, question, queryTerms)
      }))
      .filter((memory) => memory.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }

  reflect(question, answer) {
    if (!answer.includes("I found")) return null;
    return this.capture({
      type: "workflow",
      source: "AI reflection",
      text: `Question asked: "${question}" Answer pattern: cite remembered source, explain decision, give next action. This improves future onboarding answers.`,
      tags: ["reflection", "onboarding", "answer pattern"]
    });
  }

  all() {
    try {
      return JSON.parse(this.storage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  }

  clear() {
    this.storage.removeItem(KEY);
    this.storage.removeItem(HISTORY_KEY);
  }

  record(title, text) {
    const event = {
      id: crypto.randomUUID(),
      createdAt: new Date().toLocaleString(),
      title,
      text: text.trim()
    };
    this.storage.setItem(HISTORY_KEY, JSON.stringify([event, ...this.history()].slice(0, 40)));
    return event;
  }

  history() {
    try {
      return JSON.parse(this.storage.getItem(HISTORY_KEY) || "[]");
    } catch {
      return [];
    }
  }
}

function score(memory, question, queryTerms) {
  const text = `${memory.type} ${memory.source} ${memory.text} ${memory.tags.join(" ")}`.toLowerCase();
  const lowerQuestion = question.toLowerCase();
  let points = 0;

  for (const term of queryTerms) {
    if (text.includes(term)) points += term.length > 6 ? 3 : 1;
  }

  if (/why|choose|decision|instead/i.test(lowerQuestion) && memory.type === "decision") points += 4;
  if (/fix|broke|incident|bug|caused/i.test(lowerQuestion) && memory.type === "engineering_fix") points += 4;
  if (/client|customer|update|communicate/i.test(lowerQuestion) && memory.type === "client_history") points += 4;
  if (/how|process|before|ship|workflow/i.test(lowerQuestion) && memory.type === "workflow") points += 3;

  return points;
}

function extractTags(text) {
  const stop = new Set(["the", "and", "for", "with", "that", "this", "from", "will", "what", "when", "where", "which", "should", "about", "because", "into", "over"]);
  return normalizeTags(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/\s+/)
      .filter((word) => word.length > 3 && !stop.has(word))
      .slice(0, 18)
  );
}

function normalizeTags(tags) {
  return [...new Set(tags.map((tag) => tag.toLowerCase().trim()).filter(Boolean))];
}
