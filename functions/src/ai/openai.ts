import { defineSecret, defineString } from "firebase-functions/params";

import {
  buildJournalLessonPrompt,
  journalLessonJsonSchema,
} from "./prompts.js";
import { parseJournalLesson } from "./parser.js";
import type { GenerateJournalLessonInput, JournalLesson } from "./types.js";

export const openAiApiKey = defineSecret("OPENAI_API_KEY");
export const openAiModel = defineString("OPENAI_MODEL", {
  default: "gpt-4o-mini",
});

type OpenAIResponse = {
  output_text?: string;
  output?: Array<{
    content?: Array<{
      text?: string;
      type?: string;
    }>;
  }>;
};

function extractOutputText(response: OpenAIResponse) {
  if (typeof response.output_text === "string") {
    return response.output_text;
  }

  for (const output of response.output ?? []) {
    for (const content of output.content ?? []) {
      if (typeof content.text === "string") {
        return content.text;
      }
    }
  }

  throw new Error("Empty OpenAI response.");
}

export async function generateJournalLesson(
  input: GenerateJournalLessonInput,
): Promise<JournalLesson> {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openAiApiKey.value()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: openAiModel.value(),
      input: buildJournalLessonPrompt(input),
      max_output_tokens: 1200,
      text: {
        format: {
          type: "json_schema",
          name: "journal_lesson",
          schema: journalLessonJsonSchema,
          strict: true,
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed: ${response.status}`);
  }

  const data = (await response.json()) as OpenAIResponse;
  return parseJournalLesson(extractOutputText(data));
}
