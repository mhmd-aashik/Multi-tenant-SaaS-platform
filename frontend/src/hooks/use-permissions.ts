import type { TenantRole } from "@/types/tenant";

export type Permission =
  | "members:read"
  | "members:create"
  | "projects:read"
  | "projects:create"
  | "projects:update"
  | "projects:delete";

const permissions: Record<TenantRole, Permission[]> = {
  owner: [
    "members:read",
    "members:create",
    "projects:read",
    "projects:create",
    "projects:update",
    "projects:delete",
  ],

  admin: [
    "members:read",
    "members:create",
    "projects:read",
    "projects:create",
    "projects:update",
  ],

  member: ["members:read", "projects:read"],
};

export function hasPermission(
  role: TenantRole | undefined,
  permission: Permission,
): boolean {
  return role ? permissions[role].includes(permission) : false;
}
