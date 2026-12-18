import type { TenantRole } from "@/types/tenant";

export interface Member {
  id: string;
  name: string;
  email: string;
  role: TenantRole;
  joinedAt: string;
}

export interface AddMemberInput {
  email: string;
}
