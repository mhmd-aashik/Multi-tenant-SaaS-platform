"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";

import { useMe } from "@/features/auth/auth.hooks";
import { useTenantStore } from "@/stores/tenant.store";

export function SessionGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { error } = useMe();

  const expired = axios.isAxiosError(error) && error.response?.status === 401;

  useEffect(() => {
    if (!expired) return;

    void queryClient.cancelQueries().then(() => {
      queryClient.clear();
      useTenantStore.getState().clearTenant();

      toast.error("Session expired. Please sign in again.");

      router.replace("/login");
    });
  }, [expired, queryClient, router]);

  if (expired) return null;

  return children;
}
