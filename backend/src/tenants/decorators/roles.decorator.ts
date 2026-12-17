import { SetMetadata } from '@nestjs/common';
import type { Membership } from '../../database/schema/index.js';

export type TenantRole = Membership['role'];

export const ROLES_KEY = 'tenant_roles';

export const Roles = (...roles: TenantRole[]) => SetMetadata(ROLES_KEY, roles);
