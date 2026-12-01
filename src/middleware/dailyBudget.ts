import { RequestHandler } from 'express';

/**
 * Global (not per-IP) daily cap that keeps total usage inside the free-tier quotas,
 * no matter how many clients send the traffic.
 *
 * In memory on purpose: counting in Redis would spend the quota being protected.
 * The count resets on restart, including after a Render Free sleep.
 */
export function createDailyBudget(max: number) {
  let day = '';
  let used = 0;

  return function take(): boolean {
    const today = new Date().toISOString().slice(0, 10); // UTC
    if (today !== day) {
      day = today;
      used = 0;
    }
    if (used >= max) return false;
    used++;
    return true;
  };
}

export function limitDaily(take: () => boolean): RequestHandler {
  return (_req, res, next) => {
    if (!take()) {
      res.status(429).json({ error: 'daily limit reached, try again tomorrow' });
      return;
    }
    next();
  };
}
