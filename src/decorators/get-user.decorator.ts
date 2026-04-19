import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { JwtPayload } from '../interface/jwt.payload.interface';

//  This will extend the standard request Request object to include a 'user'
// property which will be attached by the authguard
interface RequestWithUser extends Request {
  user: JwtPayload;
}

export const GetUser = createParamDecorator(
  (data: keyof JwtPayload | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    // 3. Return the specific property (like 'sub') or the whole object
    return data ? user?.[data] : user;
  },
);
