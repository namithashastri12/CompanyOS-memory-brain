import { CompanyBrain } from "./brain.js";
import { demoMemories, demoQuestions, starterMemory, starterQuestion } from "./demoData.js";
import { CompanyMemory } from "./memoryStore.js";
import { formatInr, formatUsd } from "./runtimeRouter.js";

const memory = new CompanyMemory();
const brain = new CompanyBrain(memory);

const els = {
  memoryCount: document.querySelector("#memoryCount"),
  cost: document.querySelector("#cost"),
  risk: document.querySelector("#risk"),
  memoryType: document.querySelector("#memoryType"),
  memoryInput: document.querySelector("#memoryInput"),
  questionInput: document.querySelector("#questionInput"),
  captureMemory: document.querySelector("#captureMemory"),
  clearMemory: document.querySelector("#clearMemory"),
  seedDemo: document.querySelector("#seedDemo"),
  surpriseQuestion: document.querySelector("#surpriseQuestion"),
  askBrain: document.querySelector("#askBrain"),
  answer: document.querySelector("#answer"),
  answerMode: document.querySelector("#answerMode"),
  recallCount: document.querySelector("#recallCount"),
  memoryList: document.querySelector("#memoryList"),
  routeList: document.querySelector("#routeList"),
  saved: document.querySelector("#saved"),
  historyCount: document.querySelector("#historyCount"),
  historyList: document.querySelector("#historyList")
};

function capture() {
  const text = els.memoryInput.value.trim();
  if (!text) {
    els.answer.textContent = "Paste a meeting note, decision, bug fix, client note, or workflow first.";
    return;
  }

  const sourceMatch = text.match(/Source:\s*(.+)/i);
  memory.capture({
    type: els.memoryType.value,
    source: sourceMatch ? sourceMatch[1].trim() : "Manual capture",
    text
  });
  els.answerMode.textContent = "captured";
  els.answer.textContent = "Memory captured. Now ask a question a new employee would normally need a senior teammate to answer.";
  renderMemory();
}

function ask() {
  const question = els.questionInput.value.trim();
  if (!question) {
    els.answer.textContent = "Type a company-memory question first.";
    return;
  }

  const result = brain.ask(question);
  memory.record("Asked question", question);
  els.answer.textContent = result.answer;
  els.answerMode.textContent = result.memories.length ? "grounded" : "gap found";
  renderMemory(result.memories);
  renderRuntime(result.runtime);
  renderHistory();
}

function seedDemo() {
  memory.clear();
  demoMemories.forEach((item) => memory.capture(item));
  els.memoryInput.value = starterMemory;
  els.questionInput.value = starterQuestion;
  els.answerMode.textContent = "demo loaded";
  els.answer.textContent = "Demo company loaded. Ask the starter question or try: why did we choose Postgres instead of MongoDB for billing?";
  renderMemory();
  renderHistory();
}

function renderMemory(recalled = []) {
  const all = memory.all();
  els.memoryCount.textContent = String(all.length);
  els.recallCount.textContent = `${recalled.length} ${recalled.length === 1 ? "hit" : "hits"}`;

  const visible = recalled.length ? recalled : all.slice(0, 5);
  els.memoryList.innerHTML = visible.length
    ? visible.map((item) => `<div class="card"><strong>${item.source}</strong>${item.text}<br><small>${item.type} · ${item.tags.slice(0, 5).join(", ")}</small></div>`).join("")
    : `<div class="card"><strong>No memory yet</strong>Capture knowledge or load the demo company.</div>`;
}

function renderRuntime(runtime) {
  els.cost.textContent = formatInr(runtime.cost);
  els.risk.textContent = runtime.risk;
  els.saved.textContent = `${runtime.saved}% saved`;
  els.routeList.innerHTML = runtime.route
    .map((item) => `<div class="card route"><strong>${item.name} · ${item.model}</strong>${item.reason}<br><small>${formatInr(item.cost)} (${formatUsd(item.cost)}) · ${item.latencyMs} ms</small></div>`)
    .join("");
}

function renderHistory() {
  const events = memory.history();
  els.historyCount.textContent = `${events.length} ${events.length === 1 ? "event" : "events"}`;
  els.historyList.innerHTML = events.length
    ? events.map((event) => `<div class="card history-item"><strong>${event.title}</strong>${event.text}<br><small>${event.createdAt}</small></div>`).join("")
    : `<div class="card history-item"><strong>No history yet</strong>Capture a memory or ask a question. It will appear here after you reopen the site too.</div>`;
}

els.captureMemory.addEventListener("click", capture);
els.askBrain.addEventListener("click", ask);
els.seedDemo.addEventListener("click", seedDemo);
els.surpriseQuestion.addEventListener("click", () => {
  const index = Math.floor(Math.random() * demoQuestions.length);
  els.questionInput.value = demoQuestions[index];
});
els.clearMemory.addEventListener("click", () => {
  memory.clear();
  els.answerMode.textContent = "reset";
  els.answer.textContent = "Brain reset. Capture a memory or load the demo company.";
  els.routeList.innerHTML = "";
  els.cost.textContent = "₹0.00";
  els.risk.textContent = "low";
  els.saved.textContent = "0% saved";
  renderMemory();
  renderHistory();
});

els.memoryInput.value = starterMemory;
els.questionInput.value = starterQuestion;
renderMemory();
renderHistory();
