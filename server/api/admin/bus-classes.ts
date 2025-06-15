import { db } from '~/server/db'
import { busClasses } from '~/server/db/schema'

export default defineEventHandler(async () => {
  return await db.select().from(busClasses)
})
