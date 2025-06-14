import { and, eq } from 'drizzle-orm'
import { defineEventHandler, getQuery } from 'h3'
import { db } from '~/server/db/index'
import {
  busClasses,
  busRoutes,
  stations,
  trainClasses,
  trainRoutes
} from '~/server/db/schema'

export default defineEventHandler(async (event) => {
  const { bookingType, classId } = getQuery(event)

  if (!bookingType || !classId) {
    return { error: 'Missing required parameters.' }
  }

  const classIdNum = Number(classId)
  if (isNaN(classIdNum)) {
    return { error: 'Invalid classId.' }
  }

  if (bookingType === 'train') {
    // Find the train class
    const trainClass = await db.query.trainClasses.findFirst({
      where: eq(trainClasses.id, classIdNum)
    })
    if (!trainClass) {
      return { error: 'Class not found for this train.' }
    }
    // Find the train route
    const route = await db.query.trainRoutes.findFirst({
      where: eq(trainRoutes.id, trainClass.trainRouteId)
    })
    if (!route) {
      return { error: 'Train not found.' }
    }
    // From: Find the from train station
    const stationFrom = await db.query.stations.findFirst({
      where: eq(stations.id, route.fromStationId)
    })
    if (!stationFrom) {
      return { error: 'From: Station not found.' }
    }
    // To: Find the to train station
    const stationTo = await db.query.stations.findFirst({
      where: eq(stations.id, route.toStationId)
    })
    if (!stationTo) {
      return { error: 'To: Station not found.' }
    }
    return {
      type: 'train',
      fromStation: stationFrom.name,
      fromStationCode: stationFrom.code,
      toStation: stationTo.name,
      toStationCode: stationTo.code,
      departureTime: route.departureTime,
      price: trainClass.price,
      seat: trainClass.className,
      trainNumber: route.trainNumber,
      className: trainClass.className,
      currency: trainClass.currency || 'USD'
    }
  }

  if (bookingType === 'bus') {
    if (!classId) {
      return { error: 'Missing busNumber for bus ticket.' }
    }
    // Find the bus class
    const busClass = await db.query.busClasses.findFirst({
      where: and(eq(busClasses.id, classIdNum))
    })
    if (!busClass) {
      return { error: 'Class not found for this bus.' }
    }

    // Find the bus route
    const route = await db.query.busRoutes.findFirst({
      where: eq(busRoutes.id, busClass.busRouteId)
    })
    if (!route) {
      return { error: 'Bus not found.' }
    }

    // From: Find the from bus station
    const stationFrom = await db.query.stations.findFirst({
      where: eq(stations.id, route.fromStationId)
    })
    if (!stationFrom) {
      return { error: 'From: Station not found.' }
    }
    // To: Find the to bus station
    const stationTo = await db.query.stations.findFirst({
      where: eq(stations.id, route.toStationId)
    })
    if (!stationTo) {
      return { error: 'To: Station not found.' }
    }

    return {
      type: 'bus',
      fromStation: stationFrom.name,
      fromStationCode: stationFrom.code,
      toStation: stationTo.name,
      toStationCode: stationTo.code,
      departureTime: route.departureTime,
      price: busClass.price,
      seat: busClass.className,
      busNumber: route.busNumber,
      className: busClass.className,
      currency: busClass.currency || 'USD'
    }
  }

  return { error: 'Invalid bookingType.' }
})
