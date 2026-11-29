import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Request } from 'express';
import { authRateLimitFromEnv, SlidingWindowLimiter } from '../rateLimit/slidingWindowLimiter';

const { max, windowMs } = authRateLimitFromEnv();
const limiter = new SlidingWindowLimiter(max, windowMs);

@Injectable()
export class AuthRateLimitGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const req = context.switchToHttp().getRequest<Request>();
        const ip = clientIp(req);
        const route = req.route?.path || req.path || 'auth';
        const key = `${ip}:${route}`;
        if (!limiter.tryConsume(key)) {
            throw new HttpException('Too many requests', HttpStatus.TOO_MANY_REQUESTS);
        }
        return true;
    }
}

function clientIp(req: Request): string {
    const xf = req.headers['x-forwarded-for'];
    if (typeof xf === 'string' && xf.trim()) return xf.split(',')[0].trim();
    if (Array.isArray(xf) && xf[0]) return String(xf[0]).split(',')[0].trim();
    return req.ip || req.socket?.remoteAddress || 'unknown';
}
