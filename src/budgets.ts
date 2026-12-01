import { createDailyBudget } from './middleware/dailyBudget';

// Sized for Upstash Free (500k commands/month, ~16k/day). Idle worker polling takes
// ~2.2k/day at the high end. A recorded click is assumed to cost up to 40 commands
// (BullMQ Lua scripts; an unmeasured upper estimate), so the worst day is about
// 250*40 + 2000 + 100 + 2200 = 14.3k, or ~444k over 31 days.
// Raise these only after rechecking that arithmetic.
export const takeLookup = createDailyBudget(2000); // redirects and stats reads
export const takeClickRecord = createDailyBudget(250); // beyond this, redirect without recording
export const takeLinkCreate = createDailyBudget(100); // also bounds Neon storage growth
export const takeAuthRequest = createDailyBudget(200);
