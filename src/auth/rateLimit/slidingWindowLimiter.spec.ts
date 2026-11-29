import { SlidingWindowLimiter } from './slidingWindowLimiter';

describe('SlidingWindowLimiter', () => {
    it('allows up to max hits then blocks', () => {
        const lim = new SlidingWindowLimiter(2, 60_000);
        const t0 = 1_000_000;
        expect(lim.tryConsume('ip', t0)).toBe(true);
        expect(lim.tryConsume('ip', t0 + 1)).toBe(true);
        expect(lim.tryConsume('ip', t0 + 2)).toBe(false);
    });

    it('resets after window', () => {
        const lim = new SlidingWindowLimiter(1, 100);
        expect(lim.tryConsume('a', 0)).toBe(true);
        expect(lim.tryConsume('a', 50)).toBe(false);
        expect(lim.tryConsume('a', 101)).toBe(true);
    });
});
