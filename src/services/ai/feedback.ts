export type FeedbackInput = {
  korean: string;
  english: string;
};

export function createFeedback({ korean, english }: FeedbackInput) {
  void korean;
  void english;
  return Promise.resolve(
    "기억의 분위기를 먼저 살리고, 영어는 짧고 자연스럽게 정리했습니다.",
  );
}
