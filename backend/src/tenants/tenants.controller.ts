import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiConflictResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiHeader,
} from '@nestjs/swagger';

import { TenantsService } from './tenants.service.js';
import { CreateTenantDto } from './dto/create-tenant.dto.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { CurrentTenant } from './decorators/current-tenant.decorator.js';
import { TenantGuard } from './guards/tenant.guard.js';
import type { TenantContext } from './interfaces/tenant-context.interface.js';

@ApiTags('Tenants')
@ApiBearerAuth()
@ApiUnauthorizedResponse({
  description: 'Invalid or expired token',
})
@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a tenant' })
  @ApiCreatedResponse({ description: 'Tenant created' })
  @ApiConflictResponse({ description: 'Slug already exists' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateTenantDto) {
    return this.tenantsService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List my tenants' })
  @ApiOkResponse({ description: 'Tenants retrieved' })
  findAll(@CurrentUser('id') userId: string) {
    return this.tenantsService.findAll(userId);
  }

  @Get('current')
  @UseGuards(TenantGuard)
  @ApiHeader({
    name: 'X-Tenant-ID',
    required: true,
    description: 'Active tenant UUID',
  })
  @ApiOperation({ summary: 'Get active tenant details' })
  @ApiForbiddenResponse({ description: 'Tenant access denied' })
  async getCurrentTenant(@CurrentTenant() context: TenantContext) {
    const tenant = await this.tenantsService.findOne(context.tenantId);

    return {
      ...tenant,
      role: context.role,
    };
  }
}
