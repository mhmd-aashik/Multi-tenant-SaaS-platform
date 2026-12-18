import "server-only";

import axios from "axios";
import { cookies } from "next/headers";

export const ACCESS_TOKEN_COOKIE = "access_token";

const baseURL = process.env.API_URL;

if (!baseURL) {
  throw new Error("API_URL is not configured");
}

console.log("Backend API URL:", baseURL);

export const serverApi = axios.create({
  baseURL,
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function getAuthHeaders(tenantId?: string) {
  const cookieStore = await cookies();

  const token = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;

  return {
    ...(token && {
      Authorization: `Bearer ${token}`,
    }),
    ...(tenantId && {
      "X-Tenant-ID": tenantId,
    }),
  };
}
