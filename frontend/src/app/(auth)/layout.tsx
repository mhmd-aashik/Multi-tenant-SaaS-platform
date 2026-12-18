import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/server/session";

async function AuthContent({ children }: { children: ReactNode }) {
  const user = await getSession();

  if (user) redirect("/dashboard");

  return (
    <main className="min-h-screen flex items-center justify-center bg-muted/40 p-6">
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <AuthContent>{children}</AuthContent>
    </Suspense>
  );
}
