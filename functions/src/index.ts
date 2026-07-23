import { initializeApp } from "firebase-admin/app";
import { HttpsError, onCall } from "firebase-functions/v2/https";
import { setGlobalOptions } from "firebase-functions/v2";

import {
  generateJournalLesson as generateLessonWithOpenAI,
  openAiApiKey,
} from "./ai/openai.js";
import type { GenerateJournalLessonInput } from "./ai/types.js";

initializeApp();

setGlobalOptions({
  region: "asia-northeast3",
  maxInstances: 10,
});

function validateInput(data: unknown): GenerateJournalLessonInput {
  if (!data || typeof data !== "object") {
    throw new HttpsError("invalid-argument", "Invalid journal input.");
  }

  const input = data as Partial<GenerateJournalLessonInput>;
  const question = input.question?.trim();
  const korean = input.korean?.trim();

  if (!question || !korean) {
    throw new HttpsError("invalid-argument", "Question and Korean are required.");
  }

  if (question.length > 300 || korean.length > 1200) {
    throw new HttpsError("invalid-argument", "Journal input is too long.");
  }

  return { question, korean };
}

export const generateJournalLesson = onCall(
  {
    secrets: [openAiApiKey],
    timeoutSeconds: 60,
  },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "Please sign in first.");
    }

    try {
      return await generateLessonWithOpenAI(validateInput(request.data));
    } catch (error) {
      if (error instanceof HttpsError) {
        throw error;
      }

      console.error("generateJournalLesson failed", {
        message: error instanceof Error ? error.message : "Unknown error",
      });

      throw new HttpsError(
        "internal",
        "We could not prepare your English lesson. Please try again.",
      );
    }
  },
);
