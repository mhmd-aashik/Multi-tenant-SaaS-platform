import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';

import { and, eq, desc } from 'drizzle-orm';

import { DATABASE } from '../database/database.provider.js';
import type { Database } from '../database/database.provider.js';
import { Project, projects } from '../database/schema/index.js';

import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';
import { RedisService } from '../redis/redis.service.js';
import { CacheKeys } from '../redis/utils/cache-keys.js';

@Injectable()
export class ProjectsService {
  private readonly logger = new Logger(ProjectsService.name);

  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
    private readonly redis: RedisService,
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

    await this.invalidateCache(tenantId);

    return project;
  }

  async findAll(tenantId: string) {
    const key = CacheKeys.projects(tenantId);

    const cached = await this.redis.get<Project[]>(key);

    if (cached !== null) {
      this.logger.log(`CACHE HIT: ${key}`);

      return cached;
    }

    this.logger.log(`CACHE MISS: ${key}`);

    const result = await this.db
      .select()
      .from(projects)
      .where(eq(projects.tenantId, tenantId))
      .orderBy(desc(projects.createdAt));

    await this.redis.set(key, result, 60);

    return result;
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

    await this.invalidateCache(tenantId);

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

    await this.invalidateCache(tenantId);
  }

  private async invalidateCache(tenantId: string) {
    await this.redis.del(CacheKeys.projects(tenantId));
  }
}
