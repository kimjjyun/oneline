import { EmptyState } from "@/components/EmptyState";
import { LoadingState } from "@/components/LoadingState";
import { Divider } from "@/components/ui/divider";
import { HistoryCard } from "@/features/journal/components/HistoryCard";
import { groupEntriesByDate } from "@/features/journal/lib/groupEntriesByDate";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useJournalEntries } from "@/hooks/useJournalEntries";
import { formatHistoryDate } from "@/utils/date";

export function History() {
  const user = useAuthUser();
  const { entries, errorMessage, isLoading } = useJournalEntries(user?.uid);
  const groupedEntries = groupEntriesByDate(entries);

  return (
    <div className="animate-[fadeIn_220ms_ease-out] space-y-8">
      <header>
        <p className="mb-4 text-[13px] text-muted-foreground">
          기록장
        </p>
        <h1 className="text-[34px] font-bold leading-[1.12]">남겨둔 기억</h1>
      </header>

      {isLoading ? (
        <LoadingState label="기록을 불러오는 중" />
      ) : errorMessage ? (
        <EmptyState title="잠시 멈췄어요" description={errorMessage} />
      ) : entries.length === 0 ? (
        <EmptyState
          title="아직 기록이 없어요"
          description="오늘 떠오른 장면 하나부터 편하게 남겨보세요."
        />
      ) : (
        <section className="space-y-8">
          {groupedEntries.map((group) => (
            <div className="space-y-2" key={group.date}>
              <p className="text-[13px] text-muted-foreground">
                {formatHistoryDate(group.date)}
              </p>
              <div>
                {group.entries.map((entry) => (
                  <div key={entry.id}>
                    <HistoryCard
                      date={entry.question}
                      id={entry.id}
                      preview={entry.korean}
                    />
                    <Divider />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
