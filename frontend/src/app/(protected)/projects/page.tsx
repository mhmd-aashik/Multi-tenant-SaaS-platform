"use client";

import { useTenants } from "@/features/tenants/tenant.hooks";

import {
  useProjects,
  useCreateProject,
  useDeleteProject,
} from "@/features/projects/project.hooks";

import { useTenantStore } from "@/stores/tenant.store";

import { Button } from "@/components/ui/button";

export default function ProjectsPage() {
  const tenants = useTenants();
  const projects = useProjects();

  const create = useCreateProject();
  const remove = useDeleteProject();

  const { activeTenantId, setActiveTenant } = useTenantStore();

  return (
    <main className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Projects</h1>

      <select
        className="border rounded p-2"
        value={activeTenantId ?? ""}
        onChange={(e) => setActiveTenant(e.target.value)}
      >
        <option value="" disabled>
          Select tenant
        </option>

        {tenants.data?.map((tenant) => (
          <option key={tenant.id} value={tenant.id}>
            {tenant.name}
          </option>
        ))}
      </select>

      <Button
        disabled={!activeTenantId || create.isPending}
        onClick={() => {
          if (!activeTenantId) return;

          create.mutate({
            tenantId: activeTenantId,
            input: {
              name: "New Project",
              description: "TenantFlow test project",
            },
          });
        }}
      >
        Create Project
      </Button>

      {activeTenantId && projects.isPending && <p>Loading projects...</p>}

      {(tenants.error || projects.error || create.error || remove.error) && (
        <p className="text-red-500">
          {
            (tenants.error || projects.error || create.error || remove.error)
              ?.message
          }
        </p>
      )}

      {projects.data?.map((project) => (
        <div
          key={project.id}
          className="border rounded p-4 flex justify-between"
        >
          <div>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
          </div>

          <Button
            variant="destructive"
            disabled={remove.isPending}
            onClick={() => {
              if (!activeTenantId) return;

              remove.mutate({
                tenantId: activeTenantId,
                projectId: project.id,
              });
            }}
          >
            Delete
          </Button>
        </div>
      ))}
    </main>
  );
}
