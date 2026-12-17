import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { isUUID } from 'class-validator';

import type { JwtPayload } from '../interfaces/jwt-payload.interface.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      ignoreExpiration: false,

      secretOrKey: config.getOrThrow<string>('JWT_ACCESS_SECRET'),

      issuer: config.getOrThrow<string>('JWT_ISSUER'),

      audience: config.getOrThrow<string>('JWT_AUDIENCE'),

      // Only accept our explicitly supported signing algorithm.
      algorithms: ['HS256'],
    });
  }

  validate(payload: JwtPayload) {
    if (typeof payload.sub !== 'string' || !isUUID(payload.sub)) {
      throw new UnauthorizedException();
    }

    return {
      id: payload.sub,
    };
  }
}
