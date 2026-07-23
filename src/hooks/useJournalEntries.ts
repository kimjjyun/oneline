import { useEffect, useState } from "react";

import { listJournalEntries } from "@/services/firestore";
import type { JournalEntry } from "@/types/journal";

export function useJournalEntries(uid: string | undefined) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!uid) {
      return;
    }

    let isMounted = true;
    setIsLoading(true);

    void listJournalEntries(uid).then((nextEntries) => {
      if (isMounted) {
        setEntries(nextEntries);
        setErrorMessage("");
        setIsLoading(false);
      }
    }).catch(() => {
      if (isMounted) {
        setErrorMessage("기록을 불러오지 못했어요. 잠시 후 다시 확인해 주세요.");
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [uid]);

  return { entries, errorMessage, isLoading };
}
