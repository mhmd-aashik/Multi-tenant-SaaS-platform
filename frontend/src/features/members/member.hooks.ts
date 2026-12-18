"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { getMembers, addMember } from "@/actions/member.actions";

import { useTenantStore } from "@/stores/tenant.store";
import type { AddMemberInput } from "@/types/member";

export const memberKeys = {
  list: (tenantId: string | null) => ["members", tenantId] as const,
};

export function useMembers() {
  const tenantId = useTenantStore((state) => state.activeTenantId);

  return useQuery({
    queryKey: memberKeys.list(tenantId),
    enabled: Boolean(tenantId),

    queryFn: async () => {
      if (!tenantId) throw new Error("Select a tenant");

      const result = await getMembers(tenantId);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data;
    },
  });
}

export function useAddMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      tenantId,
      input,
    }: {
      tenantId: string;
      input: AddMemberInput;
    }) => {
      const result = await addMember(tenantId, input);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data;
    },

    onSuccess: (_, { tenantId }) =>
      queryClient.invalidateQueries({
        queryKey: memberKeys.list(tenantId),
      }),
  });
}
