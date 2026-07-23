import { useEffect, useState } from "react";

import { getJournalEntry } from "@/services/firestore";
import type { JournalEntry } from "@/types/journal";

type JournalEntryState = {
  entry: JournalEntry | null;
  errorMessage: string;
  isLoading: boolean;
};

export function useJournalEntry(
  uid: string | undefined,
  id: string | undefined,
) {
  const [state, setState] = useState<JournalEntryState>({
    entry: null,
    errorMessage: "",
    isLoading: true,
  });

  useEffect(() => {
    if (!uid || !id) {
      return;
    }

    let isMounted = true;
    setState((current) => ({ ...current, isLoading: true }));

    void getJournalEntry(uid, id).then((entry) => {
      if (isMounted) {
        setState({ entry, errorMessage: "", isLoading: false });
      }
    }).catch(() => {
      if (isMounted) {
        setState({
          entry: null,
          errorMessage: "기록을 불러오지 못했어요. 잠시 후 다시 확인해 주세요.",
          isLoading: false,
        });
      }
    });

    return () => {
      isMounted = false;
    };
  }, [uid, id]);

  return state;
}
