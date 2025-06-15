import { db } from '~/server/db'
import { busRoutes } from '~/server/db/schema'

export default defineEventHandler(async () => {
  return await db.select().from(busRoutes)
})
