import { Module } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module.js';
import { TenantsController } from './tenants.controller.js';
import { TenantsService } from './tenants.service.js';
import { TenantGuard } from './guards/tenant.guard.js';

@Module({
  imports: [DatabaseModule],
  controllers: [TenantsController],
  providers: [TenantsService, TenantGuard],
  exports: [TenantGuard],
})
export class TenantsModule {}
