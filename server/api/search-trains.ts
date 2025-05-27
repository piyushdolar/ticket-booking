import { and, asc, eq } from 'drizzle-orm'
import { defineEventHandler, getQuery } from 'h3'
import { db } from '~/server/db/index'
import { stations, trainClasses, trainRoutes } from '~/server/db/schema'

export default defineEventHandler(async (event) => {
  const { from, to } = getQuery(event)
  if (!from || !to) {
    return { error: 'Missing required parameters.' }
  }

  // Find station IDs
  const fromStation = await db.query.stations.findFirst({
    where: eq(stations.name, from as string)
  })
  const toStation = await db.query.stations.findFirst({
    where: eq(stations.name, to as string)
  })
  if (!fromStation || !toStation) {
    return { error: 'Invalid station(s).' }
  }

  // Find all train routes for this direction
  const routes = await db.query.trainRoutes.findMany({
    where: and(
      eq(trainRoutes.fromStationId, fromStation.id),
      eq(trainRoutes.toStationId, toStation.id)
    ),
    orderBy: asc(trainRoutes.departureTime)
  })

  // For each route, get classes
  const results = []
  for (const route of routes) {
    const classes = await db.query.trainClasses.findMany({
      where: eq(trainClasses.trainRouteId, route.id)
    })
    results.push({
      trainNumber: route.trainNumber,
      departureTime: route.departureTime,
      classes: classes.map((c) => ({
        id: c.id,
        className: c.className,
        price: c.price,
        currency: c.currency
      }))
    })
  }

  return { results }
})
