import type { JournalEntry } from "@/types/journal";

export function groupEntriesByDate(entries: JournalEntry[]) {
  return entries.reduce<Array<{ date: string; entries: JournalEntry[] }>>(
    (groups, entry) => {
      const group = groups.find((currentGroup) => currentGroup.date === entry.date);

      if (group) {
        group.entries.push(entry);
        return groups;
      }

      return [...groups, { date: entry.date, entries: [entry] }];
    },
    [],
  );
}
