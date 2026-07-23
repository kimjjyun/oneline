import { Card } from "@/components/ui/card";

type LoadingStateProps = {
  label: string;
};

export function LoadingState({ label }: LoadingStateProps) {
  return (
    <Card className="space-y-4 bg-transparent px-0" aria-live="polite">
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <div className="space-y-3">
        <div className="h-4 w-2/3 animate-pulse rounded-full bg-muted" />
        <div className="h-4 w-full animate-pulse rounded-full bg-muted" />
        <div className="h-4 w-4/5 animate-pulse rounded-full bg-muted" />
      </div>
    </Card>
  );
}
