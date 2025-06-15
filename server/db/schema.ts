// server/db/schema.ts
import {
  date,
  integer,
  json,
  numeric,
  pgTable,
  serial,
  time,
  timestamp,
  varchar
} from 'drizzle-orm/pg-core'

// USERS TABLE
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }), // optional, can be null
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }), // optional
  isAdmin: integer('is_admin').default(0), // 0 = not admin, 1 = admin
  isActivated: integer('is_activated').default(0), // 0 = not activated, 1 = activated
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})

// BOOKINGS TABLE
export const bookings = pgTable('bookings', {
  id: serial('id').primaryKey(),
  bookingRef: varchar('booking_ref', { length: 20 }).notNull().unique(),
  email: varchar('email', { length: 255 }).notNull(), // always required for contact/lookup
  userId: integer('user_id').references(() => users.id, {
    onDelete: 'set null'
  }), // link to user if exists
  type: varchar('type', { length: 20 }).notNull(), // 'train', 'bus', 'van'
  status: varchar('status', { length: 20 }).default('pending'),
  paymentId: varchar('payment_id', { length: 255 }),
  guestToken: varchar('guest_token', { length: 255 }), // to identify guest users easily
  details: json('details'), // optional metadata for special requirements
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})

// TRANSPORT TICKETS (Generic for train, bus, van)
// Multiple tickets per booking are supported (one booking = one itinerary)
export const transportTickets = pgTable('transport_tickets', {
  id: serial('id').primaryKey(),
  bookingId: integer('booking_id')
    .references(() => bookings.id)
    .notNull(),
  fromLocation: varchar('from_location', { length: 100 }).notNull(),
  toLocation: varchar('to_location', { length: 100 }).notNull(),
  travelDate: date('travel_date').notNull(),
  travelTime: time('travel_time').notNull(),
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  seatNumber: varchar('seat_number', { length: 20 }),
  passengerName: varchar('passenger_name', { length: 100 }), // for individual/family member
  passengerCount: integer('passenger_count').default(1), // for group/family
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})

// PAYMENTS
export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  bookingId: integer('booking_id')
    .references(() => bookings.id)
    .notNull(),
  provider: varchar('provider', { length: 50 }).notNull(), // 'stripe', 'bcel'
  transactionId: varchar('transaction_id', { length: 255 }).notNull(),
  status: varchar('status', { length: 20 }).default('pending'), // 'success', 'failed'
  amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),
  paidAt: timestamp('paid_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})

// REVIEWS
export const reviews = pgTable('reviews', {
  id: serial('id').primaryKey(),
  bookingId: integer('booking_id')
    .references(() => bookings.id)
    .notNull(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  rating: integer('rating').notNull(), // 1 to 5
  comment: varchar('comment', { length: 1000 }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})

// STATIONS TABLE
export const stations = pgTable('stations', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  code: varchar('code', { length: 20 }),
  type: varchar('type', { length: 20 }).notNull(), // 'train' or 'bus'
  city: varchar('city', { length: 100 }),
  country: varchar('country', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})

// TRAIN ROUTES TABLE
export const trainRoutes = pgTable('train_routes', {
  id: serial('id').primaryKey(),
  fromStationId: integer('from_station_id')
    .references(() => stations.id)
    .notNull(),
  toStationId: integer('to_station_id')
    .references(() => stations.id)
    .notNull(),
  trainNumber: varchar('train_number', { length: 20 }).notNull(),
  departureTime: time('departure_time').notNull(),
  // Optionally, add arrivalTime if needed
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})

// TRAIN CLASSES & PRICES TABLE
export const trainClasses = pgTable('train_classes', {
  id: serial('id').primaryKey(),
  trainRouteId: integer('train_route_id')
    .references(() => trainRoutes.id)
    .notNull(),
  className: varchar('class_name', { length: 50 }).notNull(), // e.g. First Class, Second Class, Business Class
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  currency: varchar('currency', { length: 10 }).default('USD'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})

// BUS ROUTES TABLE (optional, for future extensibility)
export const busRoutes = pgTable('bus_routes', {
  id: serial('id').primaryKey(),
  fromStationId: integer('from_station_id')
    .references(() => stations.id)
    .notNull(),
  toStationId: integer('to_station_id')
    .references(() => stations.id)
    .notNull(),
  busNumber: varchar('bus_number', { length: 20 }),
  departureTime: time('departure_time').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})

// BUS CLASSES & PRICES TABLE (optional, for future extensibility)
export const busClasses = pgTable('bus_classes', {
  id: serial('id').primaryKey(),
  busRouteId: integer('bus_route_id')
    .references(() => busRoutes.id)
    .notNull(),
  className: varchar('class_name', { length: 50 }).notNull(), // e.g. VIP, Standard
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  currency: varchar('currency', { length: 10 }).default('USD'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})
