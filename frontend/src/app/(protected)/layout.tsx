import type { ReactNode } from "react";
import { Suspense } from "react";
import ProtectedContent from "./protected-content";
import { SessionGuard } from "@/components/shared/session-guard";

export default function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <ProtectedContent>
        {children}
      </ProtectedContent>
    </Suspense>
  );
}