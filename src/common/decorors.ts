import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Org = createParamDecorator((_d, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();

  return req.headers['x-org-id'] || req.user?.orgId;
});
