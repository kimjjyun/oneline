import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState } from "@/components/EmptyState";
import { LoadingState } from "@/components/LoadingState";
import { Button } from "@/components/ui/button";
import { ResultCard } from "@/features/journal/components/ResultCard";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useJournalEntry } from "@/hooks/useJournalEntry";
import {
  getJournalDraft,
  removeJournalDraft,
} from "@/services/draftService";
import { saveJournalDraft } from "@/services/firestore";
import type { JournalEntry } from "@/types/journal";
import { buttonClassName } from "@/utils/buttonClassName";
import { formatHistoryDate } from "@/utils/date";

export function Result() {
  const { id } = useParams();
  const user = useAuthUser();
  const draft = getJournalDraft(id);
  const { entry, errorMessage: loadErrorMessage, isLoading } = useJournalEntry(
    user?.uid,
    id,
  );
  const [savedEntry, setSavedEntry] = useState<JournalEntry | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const result = entry ?? savedEntry ?? draft;
  const isDraft = Boolean(draft && !entry && !savedEntry);

  async function handleSave() {
    if (!user || !draft || isSaving) {
      return;
    }

    try {
      setErrorMessage("");
      setIsSaving(true);
      const nextSavedEntry = await saveJournalDraft(user.uid, draft);
      removeJournalDraft(draft.id);
      setSavedEntry(nextSavedEntry);
    } catch {
      setErrorMessage("네트워크 연결을 확인해주세요.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading && !draft) {
    return <LoadingState label="결과를 불러오는 중" />;
  }

  if (loadErrorMessage && !draft) {
    return <EmptyState title="잠시 멈췄어요" description={loadErrorMessage} />;
  }

  if (!result) {
    return (
      <EmptyState
        title="결과를 찾지 못했어요"
        description="오늘의 질문에서 다시 작성해 주세요."
      />
    );
  }

  return (
    <div className="animate-[fadeIn_220ms_ease-out] space-y-8">
      <header>
        <p className="mb-4 text-[13px] text-muted-foreground">
          {formatHistoryDate(result.date)}
        </p>
        <h1 className="text-[28px] font-semibold leading-[1.18] text-muted-foreground">
          {isDraft ? "영어로 정리했어요" : "오늘의 영어"}
        </h1>
      </header>

      <ResultCard
        betterExplanation={result.betterExplanation}
        betterExpression={result.betterExpression}
        dailyExpression={result.dailyExpression}
        english={result.english}
        grammarExplanation={result.grammarExplanation}
        koreanMeaning={result.koreanMeaning}
        korean={result.korean}
        vocabulary={result.vocabulary}
      />

      {errorMessage ? (
        <EmptyState title="저장하지 못했어요" description={errorMessage} />
      ) : null}

      <div className="grid grid-cols-2 gap-4">
        {isDraft ? (
          <>
            <Button className="w-full" disabled={isSaving} onClick={handleSave}>
              {isSaving ? "저장 중" : "저장하기"}
            </Button>
            <Link className={buttonClassName("ghost", "w-full")} to="/">
              수정하기
            </Link>
          </>
        ) : (
          <>
            <Link
              className={buttonClassName("ghost", "w-full")}
              to={`/history/${result.id}`}
            >
              원문 보기
            </Link>
            <Link className={buttonClassName("primary", "w-full")} to="/">
              새 기록
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
