import { db } from '~/server/db'
import { trainRoutes } from '~/server/db/schema'

export default defineEventHandler(async () => {
  return await db.select().from(trainRoutes)
})
