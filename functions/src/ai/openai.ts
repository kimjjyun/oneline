import { defineSecret, defineString } from "firebase-functions/params";

import { buildJournalLessonPrompt } from "./prompts.js";
import { parseJournalLesson } from "./parser.js";
import type { GenerateJournalLessonInput, JournalLesson } from "./types.js";

export const openAiApiKey = defineSecret("OPENAI_API_KEY");
export const openAiModel = defineString("OPENAI_MODEL", {
  default: "gpt-4o-mini",
});

type OpenAIChatResponse = {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
};

function extractOutputText(response: OpenAIChatResponse) {
  const content = response.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("Empty OpenAI response.");
  }

  return content;
}

export async function generateJournalLesson(
  input: GenerateJournalLessonInput,
): Promise<JournalLesson> {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openAiApiKey.value()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: openAiModel.value(),
      messages: [
        {
          role: "system",
          content:
            "You return only valid JSON for a Korean learner's short English journal lesson.",
        },
        {
          role: "user",
          content: buildJournalLessonPrompt(input),
        },
      ],
      max_completion_tokens: 900,
      response_format: {
        type: "json_object",
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI request failed: ${response.status} ${errorText}`);
  }

  const data = (await response.json()) as OpenAIChatResponse;
  return parseJournalLesson(extractOutputText(data));
}
