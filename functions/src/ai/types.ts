export type VocabularyItem = {
  word: string;
  meaning: string;
  example: string;
};

export type JournalLesson = {
  english: string;
  koreanMeaning: string;
  grammarExplanation: string;
  betterExpression: string;
  betterExplanation: string;
  dailyExpression: string;
  vocabulary: VocabularyItem[];
};

export type GenerateJournalLessonInput = {
  question: string;
  korean: string;
};
