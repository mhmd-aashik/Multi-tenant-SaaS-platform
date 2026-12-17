import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import {
  ApiTags,
  ApiBearerAuth,
  ApiHeader,
  ApiOperation,
} from '@nestjs/swagger';

import { ProjectsService } from './projects.service.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';

import { TenantGuard } from '../tenants/guards/tenant.guard.js';
import { RolesGuard } from '../tenants/guards/roles.guard.js';
import { Roles } from '../tenants/decorators/roles.decorator.js';
import { CurrentTenant } from '../tenants/decorators/current-tenant.decorator.js';

@ApiTags('Projects')
@ApiBearerAuth()
@ApiHeader({
  name: 'X-Tenant-ID',
  required: true,
})
@UseGuards(TenantGuard, RolesGuard)
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  @Roles('owner', 'admin')
  @ApiOperation({ summary: 'Create project' })
  create(
    @CurrentTenant('tenantId') tenantId: string,
    @Body() dto: CreateProjectDto,
  ) {
    return this.projectsService.create(tenantId, dto);
  }

  @Get()
  @Roles('owner', 'admin', 'member')
  @ApiOperation({ summary: 'List tenant projects' })
  findAll(@CurrentTenant('tenantId') tenantId: string) {
    return this.projectsService.findAll(tenantId);
  }

  @Get(':id')
  @Roles('owner', 'admin', 'member')
  @ApiOperation({ summary: 'Get project details' })
  findOne(
    @CurrentTenant('tenantId') tenantId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.projectsService.findOne(tenantId, id);
  }

  @Patch(':id')
  @Roles('owner', 'admin')
  @ApiOperation({ summary: 'Update project' })
  update(
    @CurrentTenant('tenantId') tenantId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProjectDto,
  ) {
    return this.projectsService.update(tenantId, id, dto);
  }

  @Delete(':id')
  @Roles('owner')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete project' })
  remove(
    @CurrentTenant('tenantId') tenantId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.projectsService.remove(tenantId, id);
  }
}
