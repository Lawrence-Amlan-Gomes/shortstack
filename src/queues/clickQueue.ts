import { Queue } from 'bullmq';
import { redisConnection } from '../redis/client';

export interface ClickJobData {
  slug: string;
}

export const clickQueue = new Queue<ClickJobData>('clicks', {
  connection: redisConnection,
  // BullMQ keeps finished jobs forever by default, which slowly fills Upstash Free
  // storage. A short tail is enough for debugging in Bull Board.
  defaultJobOptions: {
    removeOnComplete: { count: 100 },
    removeOnFail: { count: 100 },
  },
});
