// server/api/login.ts
import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { defineEventHandler, readBody } from 'h3'
import { db } from '~/server/db'
import { users } from '~/server/db/schema'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password } = body || {}
  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }
  const user = await db.query.users.findFirst({
    where: eq(users.email, email)
  })
  if (!user) {
    return { error: 'Invalid email or password.' }
  }
  if (!user.passwordHash) {
    return { error: 'No password set for this user.' }
  }
  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) {
    return { error: 'Invalid email or password.' }
  }
  // Return user info (never password)
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    isAdmin: user.isAdmin,
    isActivated: !!user.isActivated
  }
})
