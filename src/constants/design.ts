export const layout = {
  page: "space-y-8",
  stack: "space-y-6",
  maxWidth: "mx-auto flex min-h-screen w-full max-w-[560px] flex-col",
} as const;

export const surface = {
  softCard: "rounded-[20px] bg-card px-6 py-6",
  compactCard: "rounded-[20px] bg-card px-6 py-6",
  interactiveCard:
    "rounded-[20px] px-0 py-4 transition hover:bg-muted/50",
} as const;

export const typography = {
  title: "text-[34px] font-bold leading-[1.12] text-foreground",
  largeSection: "text-[28px] font-semibold leading-[1.18] text-foreground",
  question: "text-[24px] font-medium leading-[1.35] text-foreground",
  body: "text-[17px] font-normal leading-[1.62] text-foreground",
  caption: "text-[13px] font-normal leading-[1.45] text-muted-foreground",
  button: "text-[17px] font-semibold leading-none",
} as const;

export const spacing = {
  section: "space-y-6",
  loose: "space-y-8",
  pageTop: "pt-8",
} as const;

export const journal = {
  maxLength: 1200,
  maxDrafts: 5,
  localStorageKey: "memory-english-journal-entries",
} as const;
