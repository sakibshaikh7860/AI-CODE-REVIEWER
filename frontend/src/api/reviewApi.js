import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  timeout: 30000,
});

const mockReview = (code, language) => {
  const lines = code.split("\n").length;
  const hasLoop = /for\s*\(|while\s*\(|for\s+\w+\s+in/.test(code);
  return {
    score: 86,
    summary: `Your ${language} code is readable and has a clear structure. A few refinements could improve maintainability and edge-case handling.`,
    complexity: `Time: ${hasLoop ? "O(n) — depends on the loop input size" : "O(1) — no obvious input-dependent loop detected"}. Space: O(1) estimated. ${lines} lines analyzed.`,
    bugs: [
      "Consider validating inputs before processing them.",
      "Add handling for empty or unexpected values to avoid runtime errors."
    ],
    suggestions: [
      "Use descriptive names for variables and functions.",
      "Add focused unit tests for normal and edge-case inputs.",
      "Consider splitting longer logic into smaller reusable functions."
    ]
  };
};

export async function reviewCode(payload) {
  if (import.meta.env.VITE_USE_MOCK !== "false") {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return mockReview(payload.code, payload.language);
  }
  const { data } = await api.post("/reviews", payload);
  return data;
}

export function getMockHistory() {
  try {
    return JSON.parse(localStorage.getItem("codelens-history") || "[]");
  } catch {
    return [];
  }
}

export function saveReview(review, language, code) {
  const history = getMockHistory();
  const item = {
    id: crypto.randomUUID?.() || String(Date.now()),
    language,
    code,
    score: review.score,
    summary: review.summary,
    createdAt: new Date().toISOString(),
    result: review,
  };
  localStorage.setItem("codelens-history", JSON.stringify([item, ...history].slice(0, 30)));
  return item;
}