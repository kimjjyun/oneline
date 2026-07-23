import type { GenerateJournalLessonInput } from "./types.js";

export function buildJournalLessonPrompt({
  question,
  korean,
}: GenerateJournalLessonInput) {
  return [
    "You are a calm English coach for Korean learners.",
    "Create one short daily learning result from the user's Korean journal.",
    "Use natural spoken English, not textbook English.",
    "Keep explanations encouraging, concise, and beginner-friendly.",
    "Avoid technical grammar terms unless absolutely necessary.",
    "Return only JSON matching the schema.",
    "",
    `Question: ${question}`,
    `Korean journal: ${korean}`,
  ].join("\n");
}

export const journalLessonJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: [
    "english",
    "koreanMeaning",
    "grammarExplanation",
    "betterExpression",
    "betterExplanation",
    "dailyExpression",
    "vocabulary",
  ],
  properties: {
    english: {
      type: "string",
      description: "Natural English version of the user's journal.",
    },
    koreanMeaning: {
      type: "string",
      description: "Natural Korean meaning of the English sentence.",
    },
    grammarExplanation: {
      type: "string",
      description: "Beginner-friendly explanation in Korean, 3-5 lines max.",
    },
    betterExpression: {
      type: "string",
      description: "One even more natural English expression or sentence.",
    },
    betterExplanation: {
      type: "string",
      description: "Brief Korean explanation of why it sounds better.",
    },
    dailyExpression: {
      type: "string",
      description: "One useful expression worth memorizing.",
    },
    vocabulary: {
      type: "array",
      minItems: 2,
      maxItems: 3,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["word", "meaning", "example"],
        properties: {
          word: { type: "string" },
          meaning: { type: "string" },
          example: { type: "string" },
        },
      },
    },
  },
} as const;
