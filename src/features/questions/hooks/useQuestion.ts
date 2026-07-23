import { useState } from "react";

import {
  rememberQuestionId,
  selectQuestion,
} from "@/features/questions/lib/questionEngine";
import type { QuestionCategory } from "@/types/question";

const RECENT_QUESTIONS_KEY = "memory-english-recent-question-ids";

function readRecentQuestionIds() {
  const raw = localStorage.getItem(RECENT_QUESTIONS_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === "string")
      : [];
  } catch {
    return [];
  }
}

function writeRecentQuestionIds(questionIds: string[]) {
  localStorage.setItem(RECENT_QUESTIONS_KEY, JSON.stringify(questionIds));
}

export function useQuestion(category?: QuestionCategory) {
  const [question, setQuestion] = useState(() =>
    selectQuestion({
      category,
      recentQuestionIds: readRecentQuestionIds(),
    }),
  );

  function refreshQuestion(nextCategory = category) {
    const recentQuestionIds = rememberQuestionId(
      readRecentQuestionIds(),
      question.id,
    );
    writeRecentQuestionIds(recentQuestionIds);
    const nextQuestion = selectQuestion({
      category: nextCategory,
      recentQuestionIds,
    });
    setQuestion(nextQuestion);
    return nextQuestion;
  }

  function rememberCurrentQuestion(questionId = question.id) {
    writeRecentQuestionIds(
      rememberQuestionId(readRecentQuestionIds(), questionId),
    );
  }

  return { question, refreshQuestion, rememberCurrentQuestion };
}
