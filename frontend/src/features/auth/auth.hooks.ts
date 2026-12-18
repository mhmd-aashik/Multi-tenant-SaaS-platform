"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import axios from "axios";

import { login, register, getMe, logout } from "./auth.api";

import { useTenantStore } from "@/stores/tenant.store";

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (Array.isArray(message)) {
      return message.join(", ");
    }

    if (typeof message === "string") {
      return message;
    }
  }

  return "Something went wrong";
}

export function useMe() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: getMe,
    retry: false,
    staleTime: 30_000,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,

    onSuccess: async ({ user }) => {
      // Remove cached data belonging to a previous session.
      await queryClient.cancelQueries();
      queryClient.clear();
      useTenantStore.getState().clearTenant();

      queryClient.setQueryData(["auth", "me"], user);

      toast.success("Login successful");
      router.replace("/dashboard");
    },

    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: register,

    onSuccess: () => {
      toast.success("Account created successfully");
      router.replace("/login");
    },

    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,

    onSuccess: async () => {
      await queryClient.cancelQueries();
      queryClient.clear();
      useTenantStore.getState().clearTenant();

      router.replace("/login");
    },

    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
