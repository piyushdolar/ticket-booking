# Ticket Booking (Ticketly)

Train and bus ticket booking for Laos, built with Nuxt 4, Nuxt UI, and
PostgreSQL.

[Live site](https://laos-ticket-booking.vercel.app)

## Local development

Use Node.js 22.22.3 or later in the 22.x line, Node.js 24.15.0 or later in the
24.x line, or Node.js 26+. Use pnpm 10.12.1, as pinned in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

Open [localhost:3000](http://localhost:3000). For database-backed features, set
`DATABASE_URL` in your shell to the connection string for a development
PostgreSQL database before starting the app or running database commands.

## Database setup

For a fresh development database, run `pnpm run db:push` to create the schema.
Use `pnpm run db:seed` only on a disposable development database. The seed
script clears existing users, bookings, and transport data before adding sample
data.

## Build and checks

```bash
pnpm run lint
pnpm run build
pnpm run preview
```

## Production deployment

Vercel deploys the GitHub `main` branch to
[laos-ticket-booking.vercel.app](https://laos-ticket-booking.vercel.app).
Configure the production database connection as `DATABASE_URL` in the Vercel
project's Production environment.

The previous VPS was retired and its SSH deployment workflow was removed. Use
the Vercel production deployment and its build logs for release verification.
