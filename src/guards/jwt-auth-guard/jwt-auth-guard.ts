import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { JwtPayload } from '../../interface/jwt.payload.interface';

// 1. We create a dedicated interface for this request.
// This is the only way to avoid the ".user on any" error.
interface RequestWithUser extends Request {
  access_token?: string;
  user: JwtPayload; // Removing the '?' makes it a solid type
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 2. We cast here. TS might say it's "unnecessary" if it thinks it already knows
    // the type, but in NestJS 11, this is required to bridge the Express/Nest gap.
    const request = context.switchToHttp().getRequest<RequestWithUser>();

    const token = request.access_token;
    if (!token) throw new UnauthorizedException('No token provided');

    // 3. Simple fallback to ensure secret is a string
    const secret = this.configService.get<string>('JWT_SECRET') ?? '';

    try {
      // 4. We tell verifyAsync exactly what it's returning.
      // No extra 'as' assertions needed later.
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret,
      });

      // 5. This is now safe. No 'any', no brackets, just clean dot notation.
      request.user = payload;
    } catch {
      // 6. No (err) variable = no "Unsafe error typed value" error.
      throw new UnauthorizedException('Invalid or expired token');
    }

    return true;
  }
}
// {
//   "bookId": "uuid-or-id-here",
//   "rating": 5,
//   "comment": "Absolutely loved the character development!"
// }
