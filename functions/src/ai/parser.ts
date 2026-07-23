import type { JournalLesson, VocabularyItem } from "./types.js";

function isVocabularyItem(value: unknown): value is VocabularyItem {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Partial<VocabularyItem>;
  return (
    typeof item.word === "string" &&
    typeof item.meaning === "string" &&
    typeof item.example === "string"
  );
}

export function isJournalLesson(value: unknown): value is JournalLesson {
  if (!value || typeof value !== "object") {
    return false;
  }

  const lesson = value as Partial<JournalLesson>;
  return (
    typeof lesson.english === "string" &&
    typeof lesson.koreanMeaning === "string" &&
    typeof lesson.grammarExplanation === "string" &&
    typeof lesson.betterExpression === "string" &&
    typeof lesson.betterExplanation === "string" &&
    typeof lesson.dailyExpression === "string" &&
    Array.isArray(lesson.vocabulary) &&
    lesson.vocabulary.every(isVocabularyItem)
  );
}

export function parseJournalLesson(value: unknown): JournalLesson {
  if (isJournalLesson(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = JSON.parse(value) as unknown;
    if (isJournalLesson(parsed)) {
      return parsed;
    }
  }

  throw new Error("Malformed lesson JSON.");
}
