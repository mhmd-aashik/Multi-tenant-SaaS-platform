import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { eq } from 'drizzle-orm';

import { DATABASE } from '../database/database.provider.js';
import type { Database } from '../database/database.provider.js';
import { tenants, memberships } from '../database/schema/index.js';

import { CreateTenantDto } from './dto/create-tenant.dto.js';

@Injectable()
export class TenantsService {
  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
  ) {}

  async create(userId: string, dto: CreateTenantDto) {
    return this.db.transaction(async (tx) => {
      const [tenant] = await tx
        .insert(tenants)
        .values({
          name: dto.name,
          slug: dto.slug,
        })
        .onConflictDoNothing({
          target: tenants.slug,
        })
        .returning();

      if (!tenant) {
        throw new ConflictException('Tenant slug already exists');
      }

      // Tenant creation and ownership must succeed atomically.
      await tx.insert(memberships).values({
        userId,
        tenantId: tenant.id,
        role: 'owner',
      });

      return {
        ...tenant,
        role: 'owner',
      };
    });
  }

  async findAll(userId: string) {
    return this.db
      .select({
        id: tenants.id,
        name: tenants.name,
        slug: tenants.slug,
        role: memberships.role,
        createdAt: tenants.createdAt,
      })
      .from(memberships)
      .innerJoin(tenants, eq(memberships.tenantId, tenants.id))
      .where(eq(memberships.userId, userId));
  }

  async findOne(tenantId: string) {
    const [tenant] = await this.db
      .select()
      .from(tenants)
      .where(eq(tenants.id, tenantId))
      .limit(1);

    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }

    return tenant;
  }
}
