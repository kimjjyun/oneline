import { getFunctions, httpsCallable } from "firebase/functions";

import { getFirebaseApp, isFirebaseConfigured } from "@/services/firebase";
import type { EnglishResult, VocabularyItem } from "@/types/journal";

export type GenerateJournalLessonInput = {
  question: string;
  korean: string;
};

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

function isEnglishResult(value: unknown): value is EnglishResult {
  if (!value || typeof value !== "object") {
    return false;
  }

  const result = value as Partial<EnglishResult>;
  return (
    typeof result.english === "string" &&
    typeof result.koreanMeaning === "string" &&
    typeof result.grammarExplanation === "string" &&
    typeof result.betterExpression === "string" &&
    typeof result.betterExplanation === "string" &&
    typeof result.dailyExpression === "string" &&
    Array.isArray(result.vocabulary) &&
    result.vocabulary.every(isVocabularyItem)
  );
}

function createFallbackLesson(korean: string): EnglishResult {
  void korean;

  return {
    english:
      "Today, I want to remember a quiet moment that stayed with me longer than I expected.",
    koreanMeaning:
      "오늘은 생각보다 오래 마음에 남은 조용한 순간을 기억하고 싶다는 뜻이에요.",
    grammarExplanation:
      "I want to remember로 마음을 부드럽게 시작하고, stayed with me로 오래 기억에 남았다는 느낌을 자연스럽게 표현했어요.",
    betterExpression:
      "That moment stayed with me longer than I expected.",
    betterExplanation:
      "짧지만 감정이 더 선명하게 느껴지는 표현이에요. 일상 대화에서도 자연스럽게 쓸 수 있어요.",
    dailyExpression: "stay with me",
    vocabulary: [
      {
        word: "quiet",
        meaning: "조용한",
        example: "It was a quiet morning.",
      },
      {
        word: "moment",
        meaning: "순간",
        example: "I still remember that moment.",
      },
      {
        word: "expect",
        meaning: "예상하다",
        example: "It was better than I expected.",
      },
    ],
  };
}

export async function createEnglishSummary({
  question,
  korean,
}: GenerateJournalLessonInput): Promise<EnglishResult> {
  const app = getFirebaseApp();
  const aiMode = import.meta.env.VITE_AI_MODE ?? "mock";

  if (aiMode !== "functions" || !isFirebaseConfigured || !app) {
    return createFallbackLesson(korean);
  }

  const functions = getFunctions(app, import.meta.env.VITE_FIREBASE_FUNCTIONS_REGION ?? "asia-northeast3");
  const generateJournalLesson = httpsCallable<
    GenerateJournalLessonInput,
    EnglishResult
  >(functions, "generateJournalLesson");
  const response = await generateJournalLesson({ question, korean });

  if (!isEnglishResult(response.data)) {
    throw new Error("Invalid AI lesson response.");
  }

  return response.data;
}
