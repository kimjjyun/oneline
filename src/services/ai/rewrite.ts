export type RewriteInput = {
  korean: string;
};

export function rewriteMemory({ korean }: RewriteInput) {
  void korean;
  return Promise.resolve(
    "Today, I want to remember a quiet moment that stayed with me longer than I expected.",
  );
}
