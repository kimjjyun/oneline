import { RotateCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { questionCategories } from "@/features/questions/lib/questionLibrary";
import type { QuestionCategory } from "@/types/question";

const categoryLabels: Record<QuestionCategory, string> = {
  morning: "아침",
  night: "밤",
  gratitude: "고마움",
  stress: "무거움",
  school: "학교",
  work: "일",
  travel: "여행",
  relationship: "관계",
  random: "랜덤",
};

type QuestionControlsProps = {
  category: QuestionCategory | undefined;
  onCategoryChange: (category: QuestionCategory | undefined) => void;
  onRefresh: () => void;
};

export function QuestionControls({
  category,
  onCategoryChange,
  onRefresh,
}: QuestionControlsProps) {
  return (
    <div className="flex items-center gap-4">
      <label className="min-w-0 flex-1">
        <span className="sr-only">질문 카테고리</span>
        <select
          className="h-12 w-full rounded-[18px] bg-transparent px-0 text-[13px] text-muted-foreground outline-none transition duration-200 focus:text-foreground"
          onChange={(event) =>
            onCategoryChange(
              event.target.value
                ? (event.target.value as QuestionCategory)
                : undefined,
            )
          }
          value={category ?? ""}
        >
          <option value="">오늘의 질문</option>
          {questionCategories.map((questionCategory) => (
            <option key={questionCategory} value={questionCategory}>
              {categoryLabels[questionCategory]}
            </option>
          ))}
        </select>
      </label>
      <Button
        aria-label="다른 질문 보기"
        className="h-12 min-h-12 w-12 px-0 text-muted-foreground"
        onClick={onRefresh}
        title="다른 질문 보기"
        variant="ghost"
      >
        <RotateCw size={20} />
      </Button>
    </div>
  );
}
