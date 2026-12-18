"use server";

import { serverApi, getAuthHeaders } from "@/lib/server/api";

import { actionError, type ActionResult } from "@/lib/server/action-result";

import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from "@/types/project";

export async function getProjects(
  tenantId: string,
): Promise<ActionResult<Project[]>> {
  try {
    const { data } = await serverApi.get<Project[]>("/projects", {
      headers: await getAuthHeaders(tenantId),
    });

    return { success: true, data };
  } catch (error) {
    return actionError(error);
  }
}

export async function getProject(
  tenantId: string,
  projectId: string,
): Promise<ActionResult<Project>> {
  try {
    const { data } = await serverApi.get<Project>(
      `/projects/${encodeURIComponent(projectId)}`,
      {
        headers: await getAuthHeaders(tenantId),
      },
    );

    return { success: true, data };
  } catch (error) {
    return actionError(error);
  }
}

export async function createProject(
  tenantId: string,
  input: CreateProjectInput,
): Promise<ActionResult<Project>> {
  try {
    const { data } = await serverApi.post<Project>("/projects", input, {
      headers: await getAuthHeaders(tenantId),
    });

    return { success: true, data };
  } catch (error) {
    return actionError(error);
  }
}

export async function updateProject(
  tenantId: string,
  projectId: string,
  input: UpdateProjectInput,
): Promise<ActionResult<Project>> {
  try {
    const { data } = await serverApi.patch<Project>(
      `/projects/${encodeURIComponent(projectId)}`,
      input,
      {
        headers: await getAuthHeaders(tenantId),
      },
    );

    return { success: true, data };
  } catch (error) {
    return actionError(error);
  }
}

export async function deleteProject(
  tenantId: string,
  projectId: string,
): Promise<ActionResult<null>> {
  try {
    await serverApi.delete(`/projects/${encodeURIComponent(projectId)}`, {
      headers: await getAuthHeaders(tenantId),
    });

    return { success: true, data: null };
  } catch (error) {
    return actionError(error);
  }
}
