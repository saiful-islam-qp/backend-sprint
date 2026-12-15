import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuid } from 'uuid';
import { requestContextStorage } from '../../store/request-context.store';

@Injectable()
export class MyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const id = uuid();
    requestContextStorage.run({ requestId: id }, () => {
      next();
    });
  }
}
