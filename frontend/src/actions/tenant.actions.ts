"use server";

import { serverApi, getAuthHeaders } from "@/lib/server/api";

import { actionError, type ActionResult } from "@/lib/server/action-result";

import type { Tenant, CreateTenantInput } from "@/types/tenant";

export async function getTenants(): Promise<ActionResult<Tenant[]>> {
  try {
    const { data } = await serverApi.get<Tenant[]>("/tenants", {
      headers: await getAuthHeaders(),
    });

    return { success: true, data };
  } catch (error) {
    return actionError(error);
  }
}

export async function createTenant(
  input: CreateTenantInput,
): Promise<ActionResult<Tenant>> {
  try {
    const { data } = await serverApi.post<Tenant>("/tenants", input, {
      headers: await getAuthHeaders(),
    });

    return { success: true, data };
  } catch (error) {
    return actionError(error);
  }
}
