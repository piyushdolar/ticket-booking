import { and, asc, eq } from 'drizzle-orm'
import { defineEventHandler, getQuery } from 'h3'
import { db } from '~/server/db/index'
import { busClasses, busRoutes, stations } from '~/server/db/schema'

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
  const routes = await db.query.busRoutes.findMany({
    where: and(
      eq(busRoutes.fromStationId, fromStation.id),
      eq(busRoutes.toStationId, toStation.id)
    ),
    orderBy: asc(busRoutes.departureTime)
  })

  // For each route, get classes
  const results = []
  for (const route of routes) {
    const classes = await db.query.busClasses.findMany({
      where: eq(busClasses.busRouteId, route.id)
    })
    results.push({
      busNumber: route.busNumber,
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
