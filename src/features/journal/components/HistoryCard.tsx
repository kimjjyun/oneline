import { Link } from "react-router-dom";

import { typography } from "@/constants/design";

type HistoryCardProps = {
  id: string;
  date: string;
  preview: string;
};

export function HistoryCard({ id, date, preview }: HistoryCardProps) {
  return (
    <Link
      className="block rounded-[20px] py-4 transition duration-200 hover:bg-muted/50"
      to={`/history/${id}`}
    >
      <p className="mb-2 line-clamp-1 text-[17px] font-semibold leading-6 text-foreground">
        {date}
      </p>
      <p className={`${typography.caption} line-clamp-2`}>{preview}</p>
    </Link>
  );
}
