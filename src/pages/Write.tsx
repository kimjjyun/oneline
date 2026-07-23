import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { journal, typography } from "@/constants/design";
import { JournalEditor } from "@/features/journal/components/JournalEditor";
import { QuestionControls } from "@/features/questions/components/QuestionControls";
import { readActiveQuestion } from "@/features/questions/lib/activeQuestion";
import { useQuestion } from "@/features/questions/hooks/useQuestion";
import { useAuthUser } from "@/hooks/useAuthUser";
import { createJournalDraft } from "@/services/draftService";
import type { Question, QuestionCategory } from "@/types/question";

export function Write() {
  const navigate = useNavigate();
  const user = useAuthUser();
  const activeQuestion = readActiveQuestion();
  const [category, setCategory] = useState<QuestionCategory | undefined>(
    activeQuestion?.category,
  );
  const {
    question: generatedQuestion,
    refreshQuestion,
    rememberCurrentQuestion,
  } = useQuestion(category);
  const [question, setQuestion] = useState<Question>(
    activeQuestion ?? generatedQuestion,
  );
  const [korean, setKorean] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const canContinue =
    korean.trim().length > 0 && Boolean(user) && !isGenerating;

  function handleCategoryChange(nextCategory: QuestionCategory | undefined) {
    setCategory(nextCategory);
    const nextQuestion = refreshQuestion(nextCategory);
    setQuestion(nextQuestion);
  }

  function handleRefresh() {
    setQuestion(refreshQuestion());
  }

  async function handleContinue() {
    if (!user || !canContinue) {
      return;
    }

    try {
      setErrorMessage("");
      setIsGenerating(true);
      const draft = await createJournalDraft({
        questionId: question.id,
        question: question.text,
        korean: korean.trim(),
      });
      rememberCurrentQuestion(question.id);
      void navigate(`/result/${draft.id}`);
    } catch {
      setErrorMessage("영어 문장을 다듬지 못했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="animate-[fadeIn_220ms_ease-out] flex min-h-[calc(100vh-160px)] flex-col">
      <header className="space-y-4">
        <p className={typography.caption}>Today's Question</p>
        <h1 className={typography.question}>{question.text}</h1>
      </header>

      <div className="mt-8">
        <QuestionControls
          category={category}
          onCategoryChange={handleCategoryChange}
          onRefresh={handleRefresh}
        />
      </div>

      <div className="mt-8 flex-1">
        <JournalEditor
          maxLength={journal.maxLength}
          onChange={setKorean}
          value={korean}
        />
      </div>

      {errorMessage ? (
        <EmptyState title="연결이 불안정해요" description={errorMessage} />
      ) : null}

      <div className="sticky bottom-6 mt-8">
        <Button className="w-full" disabled={!canContinue} onClick={handleContinue}>
          {isGenerating ? "자연스럽게 다듬는 중" : "Continue"}
        </Button>
      </div>
    </div>
  );
}
