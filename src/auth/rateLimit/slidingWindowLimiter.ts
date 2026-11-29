/** In-process sliding window (per-instance). Enough for single-node auth. */
export class SlidingWindowLimiter {
    private readonly hits = new Map<string, number[]>();

    constructor(private readonly max: number, private readonly windowMs: number) {}

    /** @returns true if allowed */
    tryConsume(key: string, now = Date.now()): boolean {
        const cutoff = now - this.windowMs;
        const prev = this.hits.get(key) || [];
        const recent = prev.filter((t) => t > cutoff);
        if (recent.length >= this.max) {
            this.hits.set(key, recent);
            return false;
        }
        recent.push(now);
        this.hits.set(key, recent);
        return true;
    }
}

export function authRateLimitFromEnv(env: NodeJS.ProcessEnv = process.env): {
    max: number;
    windowMs: number;
} {
    const max = Math.max(1, parseInt(env.AUTH_RATE_LIMIT_MAX || '20', 10) || 20);
    const windowMs = Math.max(1000, parseInt(env.AUTH_RATE_LIMIT_WINDOW_MS || '60000', 10) || 60000);
    return { max, windowMs };
}
