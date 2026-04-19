import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

// 1. Define the shape we want the request to have
interface AuthenticatedRequest extends Request {
  access_token?: string;
}

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const authenticatedReq = req as AuthenticatedRequest;

    const publicPaths = [
      '/api/v1/auth/register',
      '/api/v1/auth/login',
      '/api/v1/health',
    ];

    if (publicPaths.includes(authenticatedReq.originalUrl)) {
      return next();
    }

    const authHeader = authenticatedReq.headers.authorization;

    // FAIL FAST: If no header or wrong format, kill it here
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Authentication token missing or invalid format',
      );
    }

    const token = authHeader.split(' ')[1];

    authenticatedReq.access_token = token;

    next();
  }
}
