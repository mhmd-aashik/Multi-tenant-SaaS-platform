import { createParamDecorator, ExecutionContext } from '@nestjs/common';

import type { TenantContext } from '../interfaces/tenant-context.interface.js';

export const CurrentTenant = createParamDecorator(
  (data: keyof TenantContext | undefined, context: ExecutionContext) => {
    const request = context
      .switchToHttp()
      .getRequest<{ tenant: TenantContext }>();

    return data ? request.tenant?.[data] : request.tenant;
  },
);
