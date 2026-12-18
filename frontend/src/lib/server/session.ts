import "server-only";

import axios from "axios";
import { cache } from "react";
import { redirect } from "next/navigation";

import { serverApi, getAuthHeaders } from "./api";
import type { User } from "@/types/auth";

export const getSession = cache(async (): Promise<User | null> => {
  const headers = await getAuthHeaders();

  if (!headers.Authorization) return null;

  try {
    const { data } = await serverApi.get<User>("/auth/me", { headers });

    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }

    throw error;
  }
});

export async function requireSession(): Promise<User> {
  const user = await getSession();

  if (!user) redirect("/login");

  return user;
}
