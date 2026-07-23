import { Card } from "@/components/ui/card";

type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Card className="bg-transparent px-0 py-12 text-center">
      <p className="mb-4 text-[24px] font-medium leading-snug">{title}</p>
      <p className="text-sm leading-6 text-muted-foreground">{description}</p>
    </Card>
  );
}
