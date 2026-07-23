import { questionLibrary } from "@/features/questions/lib/questionLibrary";
import type {
  Question,
  QuestionCategory,
  QuestionSelectionOptions,
  QuestionTimeHint,
} from "@/types/question";

const RECENT_QUESTION_LIMIT = 8;

function getTimeHint(date: Date): QuestionTimeHint {
  const hour = date.getHours();

  if (hour < 12) {
    return "morning";
  }

  if (hour >= 18) {
    return "night";
  }

  return "afternoon";
}

function byCategory(category?: QuestionCategory) {
  return (question: Question) => !category || question.category === category;
}

function byTimeHint(timeHint: QuestionTimeHint) {
  return (question: Question) =>
    question.timeHint === "any" || question.timeHint === timeHint;
}

function selectRandom(questions: Question[]) {
  const index = Math.floor(Math.random() * questions.length);
  return questions[index] ?? questionLibrary[0];
}

export function selectQuestion(options: QuestionSelectionOptions = {}) {
  const now = options.now ?? new Date();
  const timeHint = getTimeHint(now);
  const recentIds = new Set(options.recentQuestionIds ?? []);
  const categoryMatches = questionLibrary.filter(byCategory(options.category));
  const timeMatches = categoryMatches.filter(byTimeHint(timeHint));
  const preferredPool = timeMatches.length > 0 ? timeMatches : categoryMatches;
  const freshPool = preferredPool.filter((question) => !recentIds.has(question.id));
  const finalPool = freshPool.length > 0 ? freshPool : preferredPool;

  return selectRandom(finalPool.length > 0 ? finalPool : questionLibrary);
}

export function rememberQuestionId(recentQuestionIds: string[], questionId: string) {
  return [
    questionId,
    ...recentQuestionIds.filter((recentId) => recentId !== questionId),
  ].slice(0, RECENT_QUESTION_LIMIT);
}
