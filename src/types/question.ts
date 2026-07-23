export type QuestionCategory =
  | "morning"
  | "night"
  | "gratitude"
  | "stress"
  | "school"
  | "work"
  | "travel"
  | "relationship"
  | "random";

export type QuestionTimeHint = "morning" | "afternoon" | "night" | "any";

export type Question = {
  id: string;
  category: QuestionCategory;
  text: string;
  timeHint: QuestionTimeHint;
};

export type QuestionSelectionOptions = {
  category?: QuestionCategory;
  now?: Date;
  recentQuestionIds?: string[];
};
