"use server";

import { serverApi, getAuthHeaders } from "@/lib/server/api";

import { actionError, type ActionResult } from "@/lib/server/action-result";

import type { Member, AddMemberInput } from "@/types/member";

export async function getMembers(
  tenantId: string,
): Promise<ActionResult<Member[]>> {
  try {
    const { data } = await serverApi.get<Member[]>("/tenants/members", {
      headers: await getAuthHeaders(tenantId),
    });

    return { success: true, data };
  } catch (error) {
    return actionError(error);
  }
}

export async function addMember(
  tenantId: string,
  input: AddMemberInput,
): Promise<ActionResult<Member>> {
  try {
    const { data } = await serverApi.post<Member>("/tenants/members", input, {
      headers: await getAuthHeaders(tenantId),
    });

    return { success: true, data };
  } catch (error) {
    return actionError(error);
  }
}
