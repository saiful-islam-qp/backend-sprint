import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

type LatencyBucket =
  | '<50ms'
  | '50-200ms'
  | '201-500ms'
  | '501-1000ms'
  | '>1000ms';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const start = process.hrtime.bigint();
    res.on('finish', () => {
      const durationMs = Number(process.hrtime.bigint() - start) / 1_000_000;
      const bucket = this.classify(durationMs); // ← you write classify()

      console.log(
        `${req.method} ${req.originalUrl} — ${durationMs.toFixed(1)}ms [${bucket}]`,
      );
    });

    next();
  }

  private classify(ms: number): LatencyBucket {
    if (ms < 50) return '<50ms';
    if (ms < 200) return '50-200ms';
    if (ms < 500) return '201-500ms';
    if (ms < 1_000) return '501-1000ms';
    return '>1000ms';
  }
}
