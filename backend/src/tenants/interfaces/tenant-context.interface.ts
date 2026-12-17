import type { Membership } from '../../database/schema/index.js';

export interface TenantContext {
  tenantId: string;
  userId: string;
  role: Membership['role'];
}
