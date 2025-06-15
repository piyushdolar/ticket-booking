import { db } from '~/server/db'
import { trainClasses } from '~/server/db/schema'

export default defineEventHandler(async () => {
  return await db.select().from(trainClasses)
})
