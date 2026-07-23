import { Divider } from "@/components/ui/divider";
import { typography } from "@/constants/design";
import type { VocabularyItem } from "@/types/journal";

type ResultCardProps = {
  english: string;
  koreanMeaning: string;
  grammarExplanation: string;
  betterExpression: string;
  betterExplanation: string;
  dailyExpression: string;
  vocabulary: VocabularyItem[];
  korean: string;
  showOriginal?: boolean;
};

export function ResultCard({
  english,
  koreanMeaning,
  grammarExplanation,
  betterExpression,
  betterExplanation,
  dailyExpression,
  vocabulary,
  korean,
  showOriginal = true,
}: ResultCardProps) {
  return (
    <section className="space-y-8">
      <ResultSection label="English" value={english} emphasized />
      <Divider />
      <ResultSection label="Korean Meaning" value={koreanMeaning} />
      <Divider />
      <details className="group space-y-4">
        <summary className="cursor-pointer list-none text-[13px] leading-[1.45] text-muted-foreground transition group-open:text-foreground">
          Why this translation?
        </summary>
        <p className={typography.body}>{grammarExplanation}</p>
      </details>
      <Divider />
      <ResultSection label="Better Expression" value={betterExpression} />
      <p className="-mt-4 text-[13px] leading-6 text-muted-foreground">
        {betterExplanation}
      </p>
      <Divider />
      <ResultSection label="Today’s Expression" value={dailyExpression} />
      <Divider />
      <VocabularyList vocabulary={vocabulary} />
      {showOriginal ? (
        <>
          <Divider />
          <ResultSection label="Original Korean" value={korean} muted />
        </>
      ) : null}
    </section>
  );
}

function VocabularyList({ vocabulary }: { vocabulary: VocabularyItem[] }) {
  return (
    <section className="space-y-4">
      <p className={typography.caption}>Today’s Vocabulary</p>
      <div className="space-y-6">
        {vocabulary.slice(0, 3).map((item) => (
          <article className="space-y-2" key={item.word}>
            <p className="text-[17px] font-semibold leading-6 text-foreground">
              {item.word}
            </p>
            <p className="text-[17px] leading-[1.62] text-muted-foreground">
              {item.meaning}
            </p>
            <p className="text-[13px] leading-6 text-muted-foreground">
              {item.example}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

type ResultSectionProps = {
  label: string;
  value: string;
  emphasized?: boolean;
  muted?: boolean;
};

function ResultSection({
  label,
  value,
  emphasized = false,
  muted = false,
}: ResultSectionProps) {
  return (
    <article className="space-y-4">
      <p className={typography.caption}>{label}</p>
      <p
        className={
          emphasized
            ? "text-[28px] font-semibold leading-[1.3] text-foreground"
            : muted
              ? "whitespace-pre-wrap text-[17px] leading-[1.62] text-muted-foreground"
              : typography.body
        }
      >
        {value}
      </p>
    </article>
  );
}
