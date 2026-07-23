import type { ReactNode } from "react";

import { layout } from "@/constants/design";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background px-6 text-foreground sm:px-8">
      <div className={layout.maxWidth}>
        <main className="flex-1 pb-16 pt-16">{children}</main>
      </div>
    </div>
  );
}
