import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { AppShell } from "@/components/Layout/AppShell";
import { EmptyState } from "@/components/EmptyState";

const Detail = lazy(() =>
  import("@/pages/Detail").then((module) => ({ default: module.Detail })),
);
const History = lazy(() =>
  import("@/pages/History").then((module) => ({ default: module.History })),
);
const Home = lazy(() =>
  import("@/pages/Home").then((module) => ({ default: module.Home })),
);
const Result = lazy(() =>
  import("@/pages/Result").then((module) => ({ default: module.Result })),
);
const Write = lazy(() =>
  import("@/pages/Write").then((module) => ({ default: module.Write })),
);

export default function App() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <EmptyState title="화면을 준비하는 중" description="잠시만 기다려 주세요." />
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/write" element={<Write />} />
          <Route path="/history" element={<History />} />
          <Route path="/history/:id" element={<Detail />} />
          <Route path="/result/:id" element={<Result />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}
