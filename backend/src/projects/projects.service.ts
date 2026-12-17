import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import { and, eq, desc } from 'drizzle-orm';

import { DATABASE } from '../database/database.provider.js';
import type { Database } from '../database/database.provider.js';
import { projects } from '../database/schema/index.js';

import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';

@Injectable()
export class ProjectsService {
  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
  ) {}

  async create(tenantId: string, dto: CreateProjectDto) {
    const [project] = await this.db
      .insert(projects)
      .values({
        name: dto.name,
        description: dto.description,
        tenantId,
      })
      .returning();

    return project;
  }

  async findAll(tenantId: string) {
    return this.db
      .select()
      .from(projects)
      .where(eq(projects.tenantId, tenantId))
      .orderBy(desc(projects.createdAt));
  }

  async findOne(tenantId: string, projectId: string) {
    const [project] = await this.db
      .select()
      .from(projects)
      .where(and(eq(projects.id, projectId), eq(projects.tenantId, tenantId)))
      .limit(1);

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async update(tenantId: string, projectId: string, dto: UpdateProjectDto) {
    const [project] = await this.db
      .update(projects)
      .set({
        name: dto.name,
        description: dto.description,
        updatedAt: new Date(),
      })
      .where(and(eq(projects.id, projectId), eq(projects.tenantId, tenantId)))
      .returning();

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async remove(tenantId: string, projectId: string) {
    const [project] = await this.db
      .delete(projects)
      .where(and(eq(projects.id, projectId), eq(projects.tenantId, tenantId)))
      .returning({ id: projects.id });

    if (!project) {
      throw new NotFoundException('Project not found');
    }
  }
}
