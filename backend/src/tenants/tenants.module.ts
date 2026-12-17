import { Module } from '@nestjs/common';

import { DatabaseModule } from '../database/database.module.js';
import { TenantsController } from './tenants.controller.js';
import { TenantsService } from './tenants.service.js';
import { TenantGuard } from './guards/tenant.guard.js';
import { RolesGuard } from './guards/roles.guard.js';

@Module({
  imports: [DatabaseModule],
  controllers: [TenantsController],
  providers: [TenantsService, TenantGuard, RolesGuard],
  exports: [TenantGuard, RolesGuard],
})
export class TenantsModule {}
