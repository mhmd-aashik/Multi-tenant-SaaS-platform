"use client";

import { useMe, useLogout } from "@/features/auth/auth.hooks";

import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { data: user, isPending, error } = useMe();
  const logout = useLogout();

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>Unable to load user.</p>;

  return (
    <main className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>

      <p>{user?.email}</p>

      <Button
        variant="outline"
        disabled={logout.isPending}
        onClick={() => logout.mutate()}
      >
        Logout
      </Button>
    </main>
  );
}
