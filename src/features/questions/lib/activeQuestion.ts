import type { Question } from "@/types/question";

const ACTIVE_QUESTION_KEY = "memory-english-active-question";

function isQuestion(value: unknown): value is Question {
  if (!value || typeof value !== "object") {
    return false;
  }

  const question = value as Partial<Question>;
  return (
    typeof question.id === "string" &&
    typeof question.text === "string" &&
    typeof question.category === "string" &&
    typeof question.timeHint === "string"
  );
}

export function saveActiveQuestion(question: Question) {
  sessionStorage.setItem(ACTIVE_QUESTION_KEY, JSON.stringify(question));
}

export function readActiveQuestion() {
  const raw = sessionStorage.getItem(ACTIVE_QUESTION_KEY);

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    return isQuestion(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
