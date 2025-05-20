// server/api/stations.ts
import { db } from '~/server/db';
import { stations } from '~/server/db/schema';

export default defineEventHandler(async () => {
  return await db.select().from(stations);
});
