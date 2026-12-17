import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';

import { ROLES_KEY } from '../decorators/roles.decorator.js';
import type { TenantRole } from '../decorators/roles.decorator.js';
import type { TenantContext } from '../interfaces/tenant-context.interface.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<TenantRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    const request = context
      .switchToHttp()
      .getRequest<{ tenant?: TenantContext }>();

    // Fail closed if tenant authorization was not established.
    if (!request.tenant) {
      throw new ForbiddenException('Tenant context is required');
    }

    if (!requiredRoles?.length) {
      return true;
    }

    if (!requiredRoles.includes(request.tenant.role)) {
      throw new ForbiddenException('Insufficient permissions');
    }

    return true;
  }
}
