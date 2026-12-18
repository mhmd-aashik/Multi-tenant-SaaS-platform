"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { getTenants, createTenant } from "@/actions/tenant.actions";

export function useTenants() {
  return useQuery({
    queryKey: ["tenants"],
    queryFn: async () => {
      const result = await getTenants();

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data;
    },
  });
}

export function useCreateTenant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: { name: string; slug: string }) => {
      const result = await createTenant(input);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data;
    },

    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["tenants"],
      }),
  });
}
