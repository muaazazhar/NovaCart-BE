import {
  CallHandler,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import type { Request } from 'express';
import { Observable } from 'rxjs';
import { DEMO_READ_ONLY_MESSAGE, isDemoBlocked } from './demo-mode';

/** Interceptors run after all guards, so req.user is populated whichever auth guard ran. */
@Injectable()
export class DemoModeInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') return next.handle();
    const req = context
      .switchToHttp()
      .getRequest<Request & { user?: { isDemo?: boolean } }>();
    const route = req.route as { path?: string } | undefined;
    const blocked = isDemoBlocked({
      method: req.method,
      path: route?.path ?? req.path,
      isDemo: req.user?.isDemo === true,
    });
    if (blocked) throw new ForbiddenException(DEMO_READ_ONLY_MESSAGE);
    return next.handle();
  }
}
