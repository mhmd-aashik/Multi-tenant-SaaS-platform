import { ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema/index.js';

export const DATABASE = Symbol('DATABASE');
export const DATABASE_POOL = Symbol('DATABASE_POOL');

export const databasePoolProvider = {
  provide: DATABASE_POOL,
  inject: [ConfigService],
  useFactory: (config: ConfigService) => {
    // Reuse connections instead of opening one per request.
    return new Pool({
      connectionString: config.getOrThrow<string>('DATABASE_URL'),
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });
  },
};

export const databaseProvider = {
  provide: DATABASE,
  inject: [DATABASE_POOL],
  useFactory: (pool: Pool) => {
    return drizzle(pool, { schema });
  },
};

export type Database = ReturnType<typeof databaseProvider.useFactory>;
