import { typography } from "@/constants/design";

type JournalEditorProps = {
  value: string;
  onChange: (value: string) => void;
  maxLength: number;
};

export function JournalEditor({
  value,
  onChange,
  maxLength,
}: JournalEditorProps) {
  return (
    <label className="block">
      <span className="sr-only">기억 입력</span>
      <textarea
        className={`${typography.body} min-h-[60vh] w-full resize-none rounded-[20px] bg-card px-6 py-6 outline-none transition duration-200 placeholder:text-muted-foreground/70 focus:bg-white`}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        placeholder="떠오르는 것이 있다면 자유롭게 적어보세요."
        value={value}
      />
      <span className="mt-4 block text-right text-[13px] text-muted-foreground">
        {value.length}/{maxLength}
      </span>
    </label>
  );
}
