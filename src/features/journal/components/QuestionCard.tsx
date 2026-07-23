import { typography } from "@/constants/design";

type QuestionCardProps = {
  question: string;
};

export function QuestionCard({ question }: QuestionCardProps) {
  return (
    <section className="space-y-4 py-2">
      <p className={typography.caption}>Today's Question</p>
      <h2 className={typography.question}>{question}</h2>
    </section>
  );
}
