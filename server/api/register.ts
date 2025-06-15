// server/api/register.ts
import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { defineEventHandler, readBody } from 'h3'
import { db } from '~/server/db'
import { users } from '~/server/db/schema'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { name, email, password } = body || {}
  if (!name || !email || !password) {
    return { error: 'All fields are required.' }
  }
  if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    return { error: 'Invalid email address.' }
  }
  if (password.length < 6) {
    return { error: 'Password must be at least 6 characters.' }
  }
  const existing = await db.query.users.findFirst({
    where: eq(users.email, email)
  })
  if (existing) {
    return { error: 'Email already registered.' }
  }
  const passwordHash = await bcrypt.hash(password, 10)
  await db.insert(users).values({
    name,
    email,
    passwordHash,
    isActivated: 0 // Not activated by default
  })
  // TODO: Send activation email here
  return { success: true }
})
