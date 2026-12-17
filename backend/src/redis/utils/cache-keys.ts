export const CacheKeys = {
  projects: (tenantId: string) => `tenant:${tenantId}:projects`,

  project: (tenantId: string, projectId: string) =>
    `tenant:${tenantId}:projects:${projectId}`,
};
