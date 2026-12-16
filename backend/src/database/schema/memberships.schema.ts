import {
  pgTable,
  pgEnum,
  uuid,
  timestamp,
  primaryKey,
  index,
} from 'drizzle-orm/pg-core';

import { users } from './users.schema.js';
import { tenants } from './tenants.schema.js';

export const tenantRoleEnum = pgEnum('tenant_role', [
  'owner',
  'admin',
  'member',
]);

export const memberships = pgTable(
  'memberships',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, {
        onDelete: 'cascade',
      }),

    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {
        onDelete: 'cascade',
      }),

    role: tenantRoleEnum('role').default('member').notNull(),

    createdAt: timestamp('created_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    // Prevent duplicate memberships within a tenant.
    primaryKey({
      columns: [table.userId, table.tenantId],
    }),

    // Optimize queries that list members of a tenant.
    index('memberships_tenant_id_idx').on(table.tenantId),
  ],
);

export type Membership = typeof memberships.$inferSelect;

export type NewMembership = typeof memberships.$inferInsert;
