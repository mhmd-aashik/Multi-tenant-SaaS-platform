'use client';

import { useTenants } from '@/features/tenants/tenant.hooks';
import { useTenantStore } from '@/stores/tenant.store';

import {
  hasPermission,
  type Permission,
} from '@/lib/permissions';

export function usePermissions() {
  const tenantId = useTenantStore(
    (state) => state.activeTenantId,
  );

  const { data: tenants } = useTenants();

  const tenant = tenants?.find(
    (item) => item.id === tenantId,
  );

  const role = tenant?.role;

  return {
    role,
    can: (permission: Permission) =>
      hasPermission(role, permission),
  };
}