import { journal as journalConfig } from "@/constants/design";
import { createEnglishSummary } from "@/services/ai/summary";
import type {
  CreateJournalEntryInput,
  JournalDraft,
  JournalEntry,
} from "@/types/journal";

const DRAFT_STORAGE_KEY = "memory-english-journal-drafts";

function isJournalDraft(value: unknown): value is JournalDraft {
  if (!value || typeof value !== "object") {
    return false;
  }

  const draft = value as Partial<JournalDraft>;
  return (
    typeof draft.id === "string" &&
    typeof draft.question === "string" &&
    typeof draft.korean === "string" &&
    typeof draft.english === "string" &&
    typeof draft.koreanMeaning === "string" &&
    typeof draft.createdAt === "string"
  );
}

function readDrafts() {
  const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter(isJournalDraft) : [];
  } catch {
    return [];
  }
}

function writeDrafts(drafts: JournalDraft[]) {
  sessionStorage.setItem(
    DRAFT_STORAGE_KEY,
    JSON.stringify(drafts.slice(0, journalConfig.maxDrafts)),
  );
}

export async function createJournalDraft(
  input: CreateJournalEntryInput,
): Promise<JournalDraft> {
  const createdAt = new Date().toISOString();
  const result = await createEnglishSummary({
    question: input.question,
    korean: input.korean,
  });
  const draft: JournalDraft = {
    id: crypto.randomUUID(),
    date: input.date ?? createdAt.slice(0, 10),
    questionId: input.questionId,
    question: input.question,
    korean: input.korean,
    createdAt,
    ...result,
  };

  writeDrafts([draft, ...readDrafts()]);
  return draft;
}

export function getJournalDraft(id: string | undefined) {
  if (!id) {
    return null;
  }

  return readDrafts().find((draft) => draft.id === id) ?? null;
}

export function removeJournalDraft(id: string) {
  writeDrafts(readDrafts().filter((draft) => draft.id !== id));
}

export function draftToEntryPayload(
  draft: JournalDraft,
): Omit<JournalEntry, "id"> {
  const now = new Date().toISOString();

  return {
    date: draft.date,
    questionId: draft.questionId,
    question: draft.question,
    korean: draft.korean,
    english: draft.english,
    koreanMeaning: draft.koreanMeaning,
    grammarExplanation: draft.grammarExplanation,
    betterExpression: draft.betterExpression,
    betterExplanation: draft.betterExplanation,
    dailyExpression: draft.dailyExpression,
    vocabulary: draft.vocabulary,
    createdAt: draft.createdAt,
    updatedAt: now,
    favorite: false,
    tags: [],
    mood: null,
  };
}
