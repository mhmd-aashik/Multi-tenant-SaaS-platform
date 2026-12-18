"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "@/actions/project.actions";

import { useTenantStore } from "@/stores/tenant.store";

import type { CreateProjectInput, UpdateProjectInput } from "@/types/project";

export const projectKeys = {
  list: (tenantId: string | null) => ["projects", tenantId] as const,

  detail: (tenantId: string, projectId: string) =>
    ["projects", tenantId, projectId] as const,
};

export function useProjects() {
  const tenantId = useTenantStore((state) => state.activeTenantId);

  return useQuery({
    queryKey: projectKeys.list(tenantId),
    enabled: Boolean(tenantId),

    queryFn: async () => {
      if (!tenantId) throw new Error("Select a tenant");

      const result = await getProjects(tenantId);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data;
    },
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      tenantId,
      input,
    }: {
      tenantId: string;
      input: CreateProjectInput;
    }) => {
      const result = await createProject(tenantId, input);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data;
    },

    onSuccess: (_, { tenantId }) =>
      queryClient.invalidateQueries({
        queryKey: projectKeys.list(tenantId),
      }),
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      tenantId,
      projectId,
      input,
    }: {
      tenantId: string;
      projectId: string;
      input: UpdateProjectInput;
    }) => {
      const result = await updateProject(tenantId, projectId, input);

      if (!result.success) {
        throw new Error(result.message);
      }

      return result.data;
    },

    onSuccess: (_, { tenantId }) =>
      queryClient.invalidateQueries({
        queryKey: projectKeys.list(tenantId),
      }),
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      tenantId,
      projectId,
    }: {
      tenantId: string;
      projectId: string;
    }) => {
      const result = await deleteProject(tenantId, projectId);

      if (!result.success) {
        throw new Error(result.message);
      }
    },

    onSuccess: (_, { tenantId, projectId }) => {
      queryClient.removeQueries({
        queryKey: projectKeys.detail(tenantId, projectId),
      });

      return queryClient.invalidateQueries({
        queryKey: projectKeys.list(tenantId),
      });
    },
  });
}
