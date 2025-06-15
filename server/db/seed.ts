// server/db/seed.ts
import bcrypt from 'bcryptjs'
import { db } from './index'

import {
  bookings,
  busClasses,
  busRoutes,
  stations,
  trainClasses,
  trainRoutes,
  transportTickets,
  users
} from './schema'

async function seed() {
  // Clear all tables before seeding to avoid duplicate key errors
  await db.delete(transportTickets)
  await db.delete(bookings)
  await db.delete(busClasses)
  await db.delete(busRoutes)
  await db.delete(trainClasses)
  await db.delete(trainRoutes)
  await db.delete(stations)
  await db.delete(users)

  // --- USERS ---
  const userData = [
    {
      id: 1,
      name: 'John Doe (Admin)',
      email: 'admin@gmail.com',
      passwordHash: await bcrypt.hash('test@123', 10), // Hash the password
      isAdmin: 1,
      isActivated: 1
    },
    {
      id: 2,
      name: 'Jane Smith (User)',
      email: 'user@gmail.com',
      passwordHash: await bcrypt.hash('test@123', 10), // Hash the password
      isAdmin: 0,
      isActivated: 0
    }
  ]
  await db.insert(users).values(userData)

  // --- STATIONS ---
  const stationData = [
    {
      id: 1,
      name: 'Vientiane Railway Station',
      code: 'VTE',
      type: 'train',
      city: 'Vientiane',
      country: 'Laos'
    },
    {
      id: 2,
      name: 'Vang Vieng Railway Station',
      code: 'VVG',
      type: 'train',
      city: 'Vang Vieng',
      country: 'Laos'
    },
    {
      id: 3,
      name: 'Luang Prabang Railway Station',
      code: 'LPQ',
      type: 'train',
      city: 'Luang Prabang',
      country: 'Laos'
    },
    {
      id: 4,
      name: 'Vientiane Southern Bus Terminal',
      code: 'VTE-BUS',
      type: 'bus',
      city: 'Vientiane',
      country: 'Laos'
    },
    {
      id: 5,
      name: 'Vang Vieng Bus Terminal',
      code: 'VVG-BUS',
      type: 'bus',
      city: 'Vang Vieng',
      country: 'Laos'
    },
    {
      id: 6,
      name: 'Luang Prabang Bus Terminal',
      code: 'LPQ-BUS',
      type: 'bus',
      city: 'Luang Prabang',
      country: 'Laos'
    }
  ]
  await db.insert(stations).values(stationData)

  // --- TRAIN ROUTES & CLASSES ---
  // Helper for time conversion
  const t = (s: string) => (s.length === 5 ? s + ':00' : s) // '08:00' => '08:00:00'
  let trainRouteId = 1
  const trainRoutesData: Array<{
    id: number
    fromStationId: number
    toStationId: number
    trainNumber: string
    departureTime: string
  }> = []
  const trainClassesData: Array<{
    trainRouteId: number
    className: string
    price: string
    currency: string
  }> = []
  // Vientiane <-> Vang Vieng
  const vvRoutes: Array<{
    from: number
    to: number
    trains: Array<{ num: string; time: string; classes: [string, number][] }>
  }> = [
    // Vientiane to Vang Vieng
    {
      from: 1,
      to: 2,
      trains: [
        {
          num: 'D88',
          time: '08:00',
          classes: [
            ['First Class', 18.9],
            ['Second Class', 13.9]
          ]
        },
        {
          num: 'K12',
          time: '08:40',
          classes: [
            ['Soft Sleeper', 17.9],
            ['Hard Sead', 8.9]
          ]
        },
        {
          num: 'C92',
          time: '09:45',
          classes: [
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        },
        {
          num: 'C82',
          time: '13:30',
          classes: [
            ['Business Class', 27.9],
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        },
        {
          num: 'C84',
          time: '16:05',
          classes: [
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        }
      ]
    },
    // Vang Vieng to Vientiane
    {
      from: 2,
      to: 1,
      trains: [
        {
          num: 'C91',
          time: '13:46',
          classes: [
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        },
        {
          num: 'D87',
          time: '14:58',
          classes: [
            ['First Class', 18.9],
            ['Second Class', 13.9]
          ]
        },
        {
          num: 'K11',
          time: '18:58',
          classes: [
            ['Soft Sleeper', 17.9],
            ['Hard Sead', 8.9]
          ]
        },
        {
          num: 'C83',
          time: '19:51',
          classes: [
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        },
        {
          num: 'C81',
          time: '20:33',
          classes: [
            ['Business Class', 27.9],
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        }
      ]
    }
  ]
  // Vientiane <-> Luang Prabang
  const vlpRoutes: Array<{
    from: number
    to: number
    trains: Array<{ num: string; time: string; classes: [string, number][] }>
  }> = [
    // Vientiane to Luangprabang
    {
      from: 1,
      to: 3,
      trains: [
        {
          num: 'D88',
          time: '08:00',
          classes: [
            ['First Class', 32.9],
            ['Second Class', 22.9]
          ]
        },
        {
          num: 'K12',
          time: '08:40',
          classes: [
            ['Soft Sleeper', 30.9],
            ['Hard Sead', 14.9]
          ]
        },
        {
          num: 'C92',
          time: '09:45',
          classes: [
            ['First Class', 27.9],
            ['Second Class', 18.9]
          ]
        },
        {
          num: 'C82',
          time: '13:30',
          classes: [
            ['Business Class', 49.9],
            ['First Class', 27.9],
            ['Second Class', 18.9]
          ]
        },
        {
          num: 'C84',
          time: '16:05',
          classes: [
            ['First Class', 27.9],
            ['Second Class', 18.9]
          ]
        }
      ]
    },
    // Luangprabang to Vientiane
    {
      from: 3,
      to: 1,
      trains: [
        {
          num: 'C91',
          time: '12:50',
          classes: [
            ['First Class', 27.9],
            ['Second Class', 18.9]
          ]
        },
        {
          num: 'D87',
          time: '14:58',
          classes: [
            ['First Class', 32.9],
            ['Second Class', 22.9]
          ]
        },
        {
          num: 'K11',
          time: '17:38',
          classes: [
            ['Soft Sleeper', 30.9],
            ['Hard Sead', 14.9]
          ]
        },
        {
          num: 'C83',
          time: '18:56',
          classes: [
            ['First Class', 27.9],
            ['Second Class', 18.9]
          ]
        },
        {
          num: 'C81',
          time: '19:37',
          classes: [
            ['Business Class', 49.9],
            ['First Class', 27.9],
            ['Second Class', 18.9]
          ]
        }
      ]
    }
  ]
  // Vang Vieng <-> Luangprabang
  const vvlpRoutes: Array<{
    from: number
    to: number
    trains: Array<{ num: string; time: string; classes: [string, number][] }>
  }> = [
    // Vang Vieng to Luangprabang
    {
      from: 2,
      to: 3,
      trains: [
        {
          num: 'D88',
          time: '08:55',
          classes: [
            ['First Class', 18.9],
            ['Second Class', 13.9]
          ]
        },
        {
          num: 'K12',
          time: '10:06',
          classes: [
            ['Soft Sleeper', 17.9],
            ['Hard Sead', 8.9]
          ]
        },
        {
          num: 'C92',
          time: '10:45',
          classes: [
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        },
        {
          num: 'C82',
          time: '14:29',
          classes: [
            ['Business Class', 26.9],
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        },
        {
          num: 'C84',
          time: '17:22',
          classes: [
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        }
      ]
    },
    // Luangprabang to Vang Vieng
    {
      from: 3,
      to: 2,
      trains: [
        {
          num: 'C91',
          time: '12:50',
          classes: [
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        },
        {
          num: 'D87',
          time: '14:58',
          classes: [
            ['First Class', 18.9],
            ['Second Class', 13.9]
          ]
        },
        {
          num: 'K11',
          time: '17:38',
          classes: [
            ['Soft Sleeper', 17.9],
            ['Hard Sead', 8.9]
          ]
        },
        {
          num: 'C83',
          time: '18:56',
          classes: [
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        },
        {
          num: 'C81',
          time: '19:37',
          classes: [
            ['Business Class', 26.9],
            ['First Class', 16.9],
            ['Second Class', 11.9]
          ]
        }
      ]
    }
  ]
  // Helper to push routes and classes
  function addTrainRoutes(
    routeArr: Array<{
      from: number
      to: number
      trains: Array<{ num: string; time: string; classes: [string, number][] }>
    }>
  ) {
    for (const dir of routeArr) {
      for (const train of dir.trains) {
        trainRoutesData.push({
          id: trainRouteId,
          fromStationId: dir.from,
          toStationId: dir.to,
          trainNumber: train.num,
          departureTime: t(train.time)
        })
        for (const [className, price] of train.classes) {
          trainClassesData.push({
            trainRouteId,
            className,
            price: price.toString(),
            currency: 'USD'
          })
        }
        trainRouteId++
      }
    }
  }
  addTrainRoutes(vvRoutes)
  addTrainRoutes(vlpRoutes)
  addTrainRoutes(vvlpRoutes)
  await db.insert(trainRoutes).values(trainRoutesData)
  await db.insert(trainClasses).values(trainClassesData)

  // --- BUS ROUTES & CLASSES (from provided table) ---
  // Add missing stations for Cambodia/Vietnam if not present
  const extraStations = [
    {
      id: 7,
      name: 'Pakse Bus Terminal',
      code: 'PKS-BUS',
      type: 'bus',
      city: 'Pakse',
      country: 'Laos'
    },
    {
      id: 8,
      name: 'Savannakhet Bus Terminal',
      code: 'SVK-BUS',
      type: 'bus',
      city: 'Savannakhet',
      country: 'Laos'
    },
    {
      id: 9,
      name: 'Thakhek Bus Terminal',
      code: 'THK-BUS',
      type: 'bus',
      city: 'Thakhek',
      country: 'Laos'
    },
    {
      id: 10,
      name: 'Phonsavanh Bus Terminal',
      code: 'PSV-BUS',
      type: 'bus',
      city: 'Phonsavanh',
      country: 'Laos'
    },
    {
      id: 11,
      name: 'Konglor Cave Bus Stop',
      code: 'KON-BUS',
      type: 'bus',
      city: 'Konglor',
      country: 'Laos'
    },
    {
      id: 12,
      name: '4000 Island Bus Stop',
      code: 'ISL-BUS',
      type: 'bus',
      city: '4000 Island',
      country: 'Laos'
    },
    {
      id: 13,
      name: 'Siem Reap Bus Terminal',
      code: 'SRP-BUS',
      type: 'bus',
      city: 'Siem Reap',
      country: 'Cambodia'
    },
    {
      id: 14,
      name: 'Phnom Penh Bus Terminal',
      code: 'PNH-BUS',
      type: 'bus',
      city: 'Phnom Penh',
      country: 'Cambodia'
    },
    {
      id: 15,
      name: 'Hanoi Bus Terminal',
      code: 'HAN-BUS',
      type: 'bus',
      city: 'Hanoi',
      country: 'Vietnam'
    }
  ]
  await db.insert(stations).values(extraStations)

  // Helper: get station id by code
  const getStationId = (code: string) => {
    const all = [...stationData, ...extraStations]
    return all.find((s) => s.code === code)?.id
  }

  let busRouteId = 1
  const busRouteData = [
    // Vientiane - Vangvieng
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('VVG-BUS'),
      busNumber: 'MINI-1',
      departureTime: '09:00:00',
      pickUpTime: '08:30:00',
      arriveTime: '11:00:00',
      className: 'Minivan',
      price: 6.5
    },
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('VVG-BUS'),
      busNumber: 'MINI-2',
      departureTime: '12:00:00',
      pickUpTime: '11:30:00',
      arriveTime: '14:00:00',
      className: 'Minivan',
      price: 6.5
    },
    // Vangvieng - Vientiane
    {
      id: busRouteId++,
      fromStationId: getStationId('VVG-BUS'),
      toStationId: getStationId('VTE-BUS'),
      busNumber: 'MINI-3',
      departureTime: '14:00:00',
      pickUpTime: '13:30:00',
      arriveTime: '16:00:00',
      className: 'Minivan',
      price: 6.5
    },
    // Vientiane - Luangprabang
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('LPQ-BUS'),
      busNumber: 'MINI-4',
      departureTime: '08:00:00',
      pickUpTime: '07:00:00',
      arriveTime: '15:00:00',
      className: 'Minivan',
      price: 26.5
    },
    // Vientiane - Phonsavanh
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('PSV-BUS'),
      busNumber: 'SLEEP-1',
      departureTime: '20:00:00',
      pickUpTime: '18:00:00',
      arriveTime: '07:00:00',
      className: 'Sleeping Bus',
      price: 24.5
    },
    // Vientiane - Thakhek
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('THK-BUS'),
      busNumber: 'LOCAL-1',
      departureTime: '09:00:00',
      pickUpTime: '08:00:00',
      arriveTime: '17:00:00',
      className: 'Local bus',
      price: 16.5
    },
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('THK-BUS'),
      busNumber: 'VIP-1',
      departureTime: '13:00:00',
      pickUpTime: '12:00:00',
      arriveTime: '19:00:00',
      className: 'VIP bus',
      price: 19.5
    },
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('THK-BUS'),
      busNumber: 'SLEEP-2',
      departureTime: '20:00:00',
      pickUpTime: '18:00:00',
      arriveTime: '03:00:00',
      className: 'Sleeping Bus',
      price: 23.5
    },
    // Vientiane - Konglor Cave
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('KON-BUS'),
      busNumber: 'MINIVAN-1',
      departureTime: '10:00:00',
      pickUpTime: '08:00:00',
      arriveTime: '18:00:00',
      className: 'Mini Van',
      price: 18.5
    },
    // Vientiane - Savannakhet
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('SVK-BUS'),
      busNumber: 'LOCAL-2',
      departureTime: '09:00:00',
      pickUpTime: '08:00:00',
      arriveTime: '17:00:00',
      className: 'Local bus',
      price: 19.5
    },
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('SVK-BUS'),
      busNumber: 'SLEEP-3',
      departureTime: '20:00:00',
      pickUpTime: '18:00:00',
      arriveTime: '05:00:00',
      className: 'Sleeping bus',
      price: 23.5
    },
    // Vientiane - Pakse
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('PKS-BUS'),
      busNumber: 'SLEEP-4',
      departureTime: '09:00:00',
      pickUpTime: '08:00:00',
      arriveTime: '17:00:00',
      className: 'Sleeping Bus',
      price: 28.5
    },
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('PKS-BUS'),
      busNumber: 'SLEEP-5',
      departureTime: '08:00:00',
      pickUpTime: '18:00:00',
      arriveTime: '10:00:00',
      className: 'Sleeping bus',
      price: 28.5
    },
    // Vientiane - 4000 island
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('ISL-BUS'),
      busNumber: 'SLEEP-6',
      departureTime: '20:00:00',
      pickUpTime: '18:00:00',
      arriveTime: '11:00:00',
      className: 'Sleeping+sitting+boat',
      price: 36.5
    },
    // Cambodia
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('SRP-BUS'),
      busNumber: 'CAM-1',
      departureTime: '20:00:00',
      pickUpTime: '18:00:00',
      arriveTime: '20:00:00',
      className: 'Sleeping + sitting bus',
      price: 75.5
    },
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('PNH-BUS'),
      busNumber: 'CAM-2',
      departureTime: '20:00:00',
      pickUpTime: '18:00:00',
      arriveTime: '17:00:00',
      className: 'Sleeping + sitting bus',
      price: 75.5
    },
    // Vietnam
    {
      id: busRouteId++,
      fromStationId: getStationId('VTE-BUS'),
      toStationId: getStationId('HAN-BUS'),
      busNumber: 'VN-1',
      departureTime: '18:00:00',
      pickUpTime: '16:00:00',
      arriveTime: '18:00:00',
      className: 'Sleeping bus',
      price: 32.5
    }
  ]

  // Insert bus routes (without pickUpTime/arriveTime/className/price)
  await db.insert(busRoutes).values(
    busRouteData
      .filter(
        (r) => r.fromStationId !== undefined && r.toStationId !== undefined
      )
      .map((r) => ({
        id: r.id,
        fromStationId: r.fromStationId as number,
        toStationId: r.toStationId as number,
        busNumber: r.busNumber,
        departureTime: r.departureTime
      }))
  )

  // Insert bus classes (with price/className)
  await db.insert(busClasses).values(
    busRouteData.map((r) => ({
      busRouteId: r.id,
      className: r.className,
      price: r.price.toString(),
      currency: 'USD'
    }))
  )

  // --- BOOKINGS ---
  const bookingsData = [
    {
      id: 1,
      bookingRef: 'BK1001',
      email: 'somsanouk.savang@laotravels.com',
      type: 'train',
      status: 'confirmed',
      guestToken: 'guest-token-abc',
      details: { note: 'Business trip' },
      createdAt: new Date('2025-06-01T08:00:00Z'),
      updatedAt: new Date('2025-06-01T08:00:00Z')
    },
    {
      id: 2,
      bookingRef: 'BK1002',
      email: 'mali.phimmasone@gmail.com',
      type: 'bus',
      status: 'pending',
      guestToken: 'guest-token-def',
      details: { note: 'Holiday with friends' },
      createdAt: new Date('2025-06-02T09:00:00Z'),
      updatedAt: new Date('2025-06-02T09:00:00Z')
    }
  ]
  await db.insert(bookings).values(bookingsData)

  // --- TRANSPORT TICKETS ---
  const ticketData = [
    // Train booking for Somsanouk
    {
      bookingId: 1,
      fromLocation: 'Vientiane',
      toLocation: 'Vang Vieng',
      travelDate: '2025-06-10',
      travelTime: '07:30:00',
      price: '22.0',
      seatNumber: '1A',
      passengerName: 'Somsanouk Savang',
      passengerCount: 1,
      createdAt: new Date('2025-06-01T08:00:00Z'),
      updatedAt: new Date('2025-06-01T08:00:00Z')
    },
    // Bus booking for Mali and friend
    {
      bookingId: 2,
      fromLocation: 'Vientiane',
      toLocation: 'Luang Prabang',
      travelDate: '2025-06-15',
      travelTime: '13:30:00',
      price: '20.0',
      seatNumber: '3B',
      passengerName: 'Mali Phimmasone',
      passengerCount: 1,
      createdAt: new Date('2025-06-02T09:00:00Z'),
      updatedAt: new Date('2025-06-02T09:00:00Z')
    },
    {
      bookingId: 2,
      fromLocation: 'Vientiane',
      toLocation: 'Luang Prabang',
      travelDate: '2025-06-15',
      travelTime: '13:30:00',
      price: '20.0',
      seatNumber: '3C',
      passengerName: 'Khamla Souvannavong',
      passengerCount: 1,
      createdAt: new Date('2025-06-02T09:00:00Z'),
      updatedAt: new Date('2025-06-02T09:00:00Z')
    }
  ]
  for (const ticket of ticketData) {
    await db.insert(transportTickets).values(ticket)
  }

  console.log('✅ Seeded station, route, class, and booking/ticket data.')
  process.exit(0)
}

seed()
