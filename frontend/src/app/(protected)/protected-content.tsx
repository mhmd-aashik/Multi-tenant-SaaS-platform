import type { ReactNode } from "react";

import { requireSession } from "@/lib/server/session";
import { SessionGuard } from "@/components/shared/session-guard";

async function ProtectedContent({
  children,
}: {
  children: ReactNode;
}) {
  await requireSession();

  return (
    <SessionGuard>
      {children}
    </SessionGuard>
  );
}

export default ProtectedContent;