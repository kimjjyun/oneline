export type VocabularyItem = {
  word: string;
  meaning: string;
  example: string;
};

export type EnglishResult = {
  english: string;
  koreanMeaning: string;
  grammarExplanation: string;
  betterExpression: string;
  betterExplanation: string;
  dailyExpression: string;
  vocabulary: VocabularyItem[];
};

export type JournalEntry = EnglishResult & {
  id: string;
  date: string;
  questionId: string;
  question: string;
  korean: string;
  createdAt: string;
  updatedAt: string;
  favorite?: boolean;
  tags?: string[];
  mood?: string | null;
};

export type JournalDraft = EnglishResult & {
  id: string;
  date: string;
  questionId: string;
  question: string;
  korean: string;
  createdAt: string;
};

export type CreateJournalEntryInput = {
  questionId: string;
  question: string;
  korean: string;
  date?: string;
};
