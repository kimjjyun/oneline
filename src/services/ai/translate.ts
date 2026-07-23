export type TranslateInput = {
  korean: string;
};

export function translateMemory({ korean }: TranslateInput) {
  void korean;
  return Promise.resolve(
    "Today, I want to remember a quiet moment that stayed with me longer than I expected.",
  );
}
