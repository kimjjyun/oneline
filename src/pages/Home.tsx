import { Link } from "react-router-dom";

import { buttonClassName } from "@/utils/buttonClassName";
import { QuestionCard } from "@/features/journal/components/QuestionCard";
import { saveActiveQuestion } from "@/features/questions/lib/activeQuestion";
import { useQuestion } from "@/features/questions/hooks/useQuestion";
import { formatToday } from "@/utils/date";

export function Home() {
  const { question } = useQuestion();

  return (
    <div className="animate-[fadeIn_220ms_ease-out] flex min-h-[calc(100vh-160px)] flex-col justify-between">
      <section className="space-y-12">
        <div className="space-y-12">
          <p className="text-[13px] text-muted-foreground">{formatToday()}</p>
          <div className="space-y-4">
            <h1 className="text-[34px] font-bold leading-[1.12]">
              Good Morning.
            </h1>
          </div>
        </div>
        <QuestionCard question={question.text} />
      </section>

      <div className="space-y-4 pb-2">
        <Link
          className={buttonClassName("primary", "w-full")}
          onClick={() => saveActiveQuestion(question)}
          to="/write"
        >
          답변 시작
        </Link>
        <Link
          className="block text-center text-[13px] text-muted-foreground transition hover:text-foreground"
          to="/history"
        >
          Recent Entries
        </Link>
      </div>
    </div>
  );
}
