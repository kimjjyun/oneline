import type { GenerateJournalLessonInput } from "./types.js";

export function buildJournalLessonPrompt({
  question,
  korean,
}: GenerateJournalLessonInput) {
  return [
    "You are a calm English coach for Korean learners.",
    "Create one short daily learning result from the user's Korean journal.",
    "Use natural spoken English, not textbook English.",
    "Prioritize speed and clarity. Keep every field short.",
    "Keep explanations warm, specific, and beginner-friendly.",
    "When correcting the user's sentence, explain what changed and why in kind Korean.",
    "Use phrases like '이렇게 바꾸면...' and '원래 느낌은 살리면서...' when helpful.",
    "Avoid technical grammar terms unless absolutely necessary.",
    "Do not over-explain. One or two Korean sentences are enough for each explanation.",
    "Return only a JSON object with exactly these keys:",
    "{",
    '  "english": "1-2 natural English sentences",',
    '  "koreanMeaning": "brief Korean meaning",',
    '  "grammarExplanation": "kind Korean explanation of what changed and why",',
    '  "betterExpression": "one short, more natural English expression",',
    '  "betterExplanation": "warm Korean explanation of why it sounds better",',
    '  "dailyExpression": "one useful English phrase",',
    '  "vocabulary": [{"word": "English word", "meaning": "Korean meaning", "example": "short English example"}]',
    "}",
    "Do not include markdown. Do not include extra keys.",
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
      description: "Natural English version of the user's journal. Keep it to 1-2 sentences.",
    },
    koreanMeaning: {
      type: "string",
      description: "Natural Korean meaning of the English sentence. Keep it brief.",
    },
    grammarExplanation: {
      type: "string",
      description: "Kind Korean explanation of what changed and why. 1-2 sentences.",
    },
    betterExpression: {
      type: "string",
      description: "One more natural English expression or sentence. Keep it short.",
    },
    betterExplanation: {
      type: "string",
      description: "Warm Korean explanation of why this sounds better. 1-2 sentences.",
    },
    dailyExpression: {
      type: "string",
      description: "One useful expression worth memorizing.",
    },
    vocabulary: {
      type: "array",
      minItems: 1,
      maxItems: 2,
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
