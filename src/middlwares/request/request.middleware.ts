import { ConsoleLogger, Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class RequestMiddleware implements NestMiddleware {
  private logger = new ConsoleLogger(RequestMiddleware.name);
  use(req: Request, res: Response, next: NextFunction) {
    this.logger.log(
      `${new Date().toISOString()} - ${req.method} ${req.headers['user-agent']}`,
    );
    next();
  }
}
