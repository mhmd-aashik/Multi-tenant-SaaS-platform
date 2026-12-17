import {
  Injectable,
  Inject,
  CanActivate,
  ExecutionContext,
  BadRequestException,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';

import { and, eq } from 'drizzle-orm';
import { isUUID } from 'class-validator';

import { DATABASE } from '../../database/database.provider.js';
import type { Database } from '../../database/database.provider.js';
import { memberships } from '../../database/schema/index.js';

import type { AuthenticatedUser } from '../../auth/decorators/current-user.decorator.js';
import type { TenantContext } from '../interfaces/tenant-context.interface.js';

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string | string[] | undefined>;
      user?: AuthenticatedUser;
      tenant?: TenantContext;
    }>();

    const userId = request.user?.id;
    const tenantId = request.headers['x-tenant-id'];

    if (!userId) {
      throw new UnauthorizedException();
    }

    if (typeof tenantId !== 'string' || !isUUID(tenantId)) {
      throw new BadRequestException('Valid X-Tenant-ID header is required');
    }

    // Validate both identity and tenant membership.
    const [membership] = await this.db
      .select({
        tenantId: memberships.tenantId,
        userId: memberships.userId,
        role: memberships.role,
      })
      .from(memberships)
      .where(
        and(eq(memberships.userId, userId), eq(memberships.tenantId, tenantId)),
      )
      .limit(1);

    if (!membership) {
      throw new ForbiddenException('Access to this tenant is denied');
    }

    request.tenant = membership;

    return true;
  }
}
