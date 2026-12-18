export type TenantRole = "owner" | "admin" | "member";

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  role: TenantRole;
  createdAt: string;
}

export interface CreateTenantInput {
  name: string;
  slug: string;
}
