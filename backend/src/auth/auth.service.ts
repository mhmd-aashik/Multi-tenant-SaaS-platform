import { Injectable, Inject, ConflictException } from '@nestjs/common';
import * as argon2 from 'argon2';

import { DATABASE } from '../database/database.provider.js';
import type { Database } from '../database/database.provider.js';
import { users } from '../database/schema/index.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
  ) {}

  async register(dto: RegisterDto) {
    const passwordHash = await argon2.hash(dto.password, {
      type: argon2.argon2id,
      memoryCost: 19456,
      timeCost: 2,
      parallelism: 1,
    });

    const [user] = await this.db
      .insert(users)
      .values({
        name: dto.name,
        email: dto.email,
        passwordHash,
      })
      .onConflictDoNothing({
        target: users.email,
      })
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        createdAt: users.createdAt,
      });

    if (!user) {
      throw new ConflictException('Email already registered');
    }

    return user;
  }
}
