import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  type DocumentData,
} from "firebase/firestore";

import { journal as journalConfig } from "@/constants/design";
import { readJsonArray, writeJson } from "@/lib/storage";
import { createEnglishSummary } from "@/services/ai/summary";
import { draftToEntryPayload } from "@/services/draftService";
import { getFirebaseDb, isFirebaseConfigured } from "@/services/firebase";
import type {
  CreateJournalEntryInput,
  EnglishResult,
  JournalDraft,
  JournalEntry,
} from "@/types/journal";

const LEGACY_STORAGE_KEY = "memory-english-journal-records";

function getJournalCollectionPath(uid: string) {
  return ["users", uid, "journal"] as const;
}

function isJournalEntry(value: unknown): value is JournalEntry {
  if (!value || typeof value !== "object") {
    return false;
  }

  const entry = value as Partial<JournalEntry>;
  return (
    typeof entry.id === "string" &&
    typeof entry.createdAt === "string" &&
    typeof entry.question === "string" &&
    typeof entry.korean === "string" &&
    typeof entry.english === "string" &&
    typeof entry.koreanMeaning === "string" &&
    typeof entry.dailyExpression === "string"
  );
}

function readLocalEntries() {
  const entries = readJsonArray(journalConfig.localStorageKey, isJournalEntry);

  if (entries.length > 0) {
    return entries;
  }

  return readJsonArray(LEGACY_STORAGE_KEY, isJournalEntry);
}

function writeLocalEntries(entries: JournalEntry[]) {
  writeJson(journalConfig.localStorageKey, entries);
}

function readString(data: DocumentData, key: string, fallback = "") {
  const value = data[key] as unknown;
  return typeof value === "string" ? value : fallback;
}

function fromFirestore(id: string, data: DocumentData): JournalEntry {
  const createdAt = readString(data, "createdAt", new Date().toISOString());
  const legacyExpression = readString(data, "expression");
  const legacyComment = readString(data, "aiComment");
  const vocabulary = Array.isArray(data.vocabulary)
    ? data.vocabulary
        .filter((item: unknown): item is Record<string, unknown> =>
          Boolean(item) && typeof item === "object",
        )
        .map((item) => ({
          word: typeof item.word === "string" ? item.word : "",
          meaning: typeof item.meaning === "string" ? item.meaning : "",
          example: typeof item.example === "string" ? item.example : "",
        }))
        .filter((item) => item.word && item.meaning && item.example)
    : [];

  return {
    id,
    date: readString(data, "date", createdAt.slice(0, 10)),
    questionId: readString(data, "questionId", "legacy-question"),
    question: readString(data, "question"),
    korean: readString(data, "korean"),
    english: readString(data, "english"),
    koreanMeaning: readString(data, "koreanMeaning", readString(data, "english")),
    grammarExplanation: readString(
      data,
      "grammarExplanation",
      legacyComment || "자연스럽게 읽히도록 짧고 부드러운 문장으로 정리했어요.",
    ),
    betterExpression: readString(data, "betterExpression", readString(data, "english")),
    betterExplanation: readString(
      data,
      "betterExplanation",
      "조금 더 일상적인 느낌으로 말할 수 있는 표현이에요.",
    ),
    dailyExpression: readString(data, "dailyExpression", legacyExpression),
    vocabulary,
    createdAt,
    updatedAt: readString(data, "updatedAt", createdAt),
    favorite: typeof data.favorite === "boolean" ? data.favorite : false,
    tags: Array.isArray(data.tags)
      ? data.tags.filter((tag: unknown): tag is string => typeof tag === "string")
      : [],
    mood: typeof data.mood === "string" ? data.mood : null,
  };
}

function createEntryPayload(
  input: CreateJournalEntryInput,
  result: EnglishResult,
  timestamps: { createdAt: string; updatedAt: string },
) {
  return {
    date: input.date ?? timestamps.createdAt.slice(0, 10),
    questionId: input.questionId,
    question: input.question,
    korean: input.korean,
    english: result.english,
    koreanMeaning: result.koreanMeaning,
    grammarExplanation: result.grammarExplanation,
    betterExpression: result.betterExpression,
    betterExplanation: result.betterExplanation,
    dailyExpression: result.dailyExpression,
    vocabulary: result.vocabulary,
    favorite: false,
    tags: [],
    mood: null,
    ...timestamps,
  } satisfies Omit<JournalEntry, "id">;
}

async function saveEntryPayload(
  uid: string,
  payload: Omit<JournalEntry, "id">,
): Promise<JournalEntry> {
  const provisionalEntry: JournalEntry = {
    id: crypto.randomUUID(),
    ...payload,
  };
  const db = getFirebaseDb();

  if (!isFirebaseConfigured || !db) {
    const nextEntries = [provisionalEntry, ...readLocalEntries()];
    writeLocalEntries(nextEntries);
    return provisionalEntry;
  }

  const saved = await addDoc(collection(db, ...getJournalCollectionPath(uid)), {
    ...payload,
    createdAtServer: serverTimestamp(),
    updatedAtServer: serverTimestamp(),
  });

  return { ...provisionalEntry, id: saved.id };
}

export async function createJournalEntry(
  uid: string,
  input: CreateJournalEntryInput,
): Promise<JournalEntry> {
  const createdAt = new Date().toISOString();
  const updatedAt = createdAt;
  const result = await createEnglishSummary({
    question: input.question,
    korean: input.korean,
  });
  const payload = createEntryPayload(input, result, { createdAt, updatedAt });

  return saveEntryPayload(uid, payload);
}

export async function saveJournalDraft(
  uid: string,
  draft: JournalDraft,
): Promise<JournalEntry> {
  return saveEntryPayload(uid, draftToEntryPayload(draft));
}

export async function listJournalEntries(uid: string): Promise<JournalEntry[]> {
  const db = getFirebaseDb();

  if (!isFirebaseConfigured || !db) {
    return readLocalEntries();
  }

  const journalQuery = query(
    collection(db, ...getJournalCollectionPath(uid)),
    orderBy("createdAt", "desc"),
  );
  const snapshot = await getDocs(journalQuery);

  return snapshot.docs.map((entryDoc) =>
    fromFirestore(entryDoc.id, entryDoc.data()),
  );
}

export async function getJournalEntry(
  uid: string,
  id: string,
): Promise<JournalEntry | null> {
  const db = getFirebaseDb();

  if (!isFirebaseConfigured || !db) {
    return readLocalEntries().find((entry) => entry.id === id) ?? null;
  }

  const entryRef = doc(db, ...getJournalCollectionPath(uid), id);
  const snapshot = await getDoc(entryRef);

  if (!snapshot.exists()) {
    return null;
  }

  return fromFirestore(snapshot.id, snapshot.data());
}
