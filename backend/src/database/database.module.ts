import { Module, Inject, OnApplicationShutdown } from '@nestjs/common';
import { Pool } from 'pg';
import {
  DATABASE,
  DATABASE_POOL,
  databaseProvider,
  databasePoolProvider,
} from './database.provider.js';

@Module({
  providers: [databasePoolProvider, databaseProvider],
  exports: [DATABASE],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(
    @Inject(DATABASE_POOL)
    private readonly pool: Pool,
  ) {}

  async onApplicationShutdown() {
    // Release database connections during shutdown.
    await this.pool.end();
  }
}
