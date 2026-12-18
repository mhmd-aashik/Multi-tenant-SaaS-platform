"use client";

import { useState } from "react";
import { toast } from "sonner";

import { useMembers, useAddMember } from "@/features/members/member.hooks";

import { useTenantStore } from "@/stores/tenant.store";
import { usePermissions } from "@/hooks/use-permissions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function MembersPage() {
  const [email, setEmail] = useState("");

  const tenantId = useTenantStore((state) => state.activeTenantId);

  const members = useMembers();
  const add = useAddMember();
  const { can } = usePermissions();

  if (!tenantId) return <p>Select a tenant first.</p>;
  if (members.isPending) return <p>Loading...</p>;
  if (members.error) return <p>{members.error.message}</p>;

  return (
    <main className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Members</h1>

      {can("members:create") && (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();

            add.mutate(
              {
                tenantId,
                input: { email },
              },
              {
                onSuccess: () => {
                  toast.success("Member added");
                  setEmail("");
                },
                onError: (error) => toast.error(error.message),
              },
            );
          }}
        >
          <Input
            type="email"
            placeholder="Enter member email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Button disabled={add.isPending}>Add Member</Button>
        </form>
      )}

      {members.data?.map((member) => (
        <div
          key={member.id}
          className="border rounded-lg p-4 flex justify-between"
        >
          <div>
            <h2 className="font-medium">{member.name}</h2>
            <p className="text-sm text-muted-foreground">{member.email}</p>
          </div>

          <Badge variant="secondary">{member.role}</Badge>
        </div>
      ))}
    </main>
  );
}
