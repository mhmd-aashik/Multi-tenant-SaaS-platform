import { Inject, Injectable } from '@nestjs/common';
import { sql } from 'drizzle-orm';
import { DATABASE } from './database/database.provider.js';
import type { Database } from './database/database.provider.js';

@Injectable()
export class AppService {
  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
  ) {}

  async getHello() {
    await this.db.execute(sql`SELECT 1`);

    return {
      status: 'ok',
      database: 'connected',
    };
  }
}
