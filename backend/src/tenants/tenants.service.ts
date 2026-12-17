import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { eq } from 'drizzle-orm';

import { DATABASE } from '../database/database.provider.js';
import type { Database } from '../database/database.provider.js';
import { tenants, memberships, users } from '../database/schema/index.js';

import { CreateTenantDto } from './dto/create-tenant.dto.js';
import { AddMemberDto } from './dto/add-member.dto.js';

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

  async findMembers(tenantId: string) {
    return this.db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        role: memberships.role,
        joinedAt: memberships.createdAt,
      })
      .from(memberships)
      .innerJoin(users, eq(memberships.userId, users.id))
      .where(eq(memberships.tenantId, tenantId));
  }

  async addMember(tenantId: string, dto: AddMemberDto) {
    const [user] = await this.db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
      })
      .from(users)
      .where(eq(users.email, dto.email))
      .limit(1);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // The database constraint prevents concurrent duplicate memberships.
    const [membership] = await this.db
      .insert(memberships)
      .values({
        tenantId,
        userId: user.id,
        role: 'member',
      })
      .onConflictDoNothing({
        target: [memberships.userId, memberships.tenantId],
      })
      .returning();

    if (!membership) {
      throw new ConflictException('User is already a tenant member');
    }

    return {
      ...user,
      role: membership.role,
      joinedAt: membership.createdAt,
    };
  }
}
