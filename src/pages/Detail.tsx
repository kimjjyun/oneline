import { useParams } from "react-router-dom";

import { EmptyState } from "@/components/EmptyState";
import { LoadingState } from "@/components/LoadingState";
import { ResultCard } from "@/features/journal/components/ResultCard";
import { typography } from "@/constants/design";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useJournalEntry } from "@/hooks/useJournalEntry";
import { formatHistoryDate } from "@/utils/date";

export function Detail() {
  const { id } = useParams();
  const user = useAuthUser();
  const { entry, errorMessage, isLoading } = useJournalEntry(user?.uid, id);

  if (isLoading) {
    return <LoadingState label="기록을 불러오는 중" />;
  }

  if (errorMessage) {
    return <EmptyState title="잠시 멈췄어요" description={errorMessage} />;
  }

  if (!entry) {
    return (
      <EmptyState
        title="기록을 찾지 못했어요"
        description="기록장에서 다시 선택해 주세요."
      />
    );
  }

  return (
    <article className="animate-[fadeIn_220ms_ease-out] space-y-8">
      <header>
        <p className="mb-4 text-[13px] text-muted-foreground">
          {formatHistoryDate(entry.date)}
        </p>
        <h1 className="text-[28px] font-semibold leading-[1.18]">
          {entry.question}
        </h1>
      </header>

      <section className="space-y-4">
        <p className={typography.caption}>한국어</p>
        <p className={`${typography.body} whitespace-pre-wrap`}>
          {entry.korean}
        </p>
      </section>

      <ResultCard
        betterExplanation={entry.betterExplanation}
        betterExpression={entry.betterExpression}
        dailyExpression={entry.dailyExpression}
        english={entry.english}
        grammarExplanation={entry.grammarExplanation}
        koreanMeaning={entry.koreanMeaning}
        korean={entry.korean}
        showOriginal={false}
        vocabulary={entry.vocabulary}
      />
    </article>
  );
}
