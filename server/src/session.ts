import type { Request } from 'express'

declare module 'express-session' {
  interface SessionData {
    userId?: string
  }
}

export const SESSION_COOKIE = process.env.SESSION_COOKIE_NAME ?? 'yelpkamp.sid'
export const SESSION_MAX_AGE = 7 * 24 * 60 * 60 * 1000

export function sessionSecret() {
  return process.env.SESSION_SECRET ?? 'yelp-kamp-local-session-secret-change-me'
}

export function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    maxAge: SESSION_MAX_AGE,
  }
}

/** Rotates the session id on login/registration to prevent session fixation. */
export function startSession(req: Request, userId: string) {
  return new Promise<void>((resolve, reject) => {
    req.session.regenerate((error) => {
      if (error) return reject(error)
      req.session.userId = userId
      req.session.save((saveError) => (saveError ? reject(saveError) : resolve()))
    })
  })
}

export function endSession(req: Request) {
  return new Promise<void>((resolve, reject) => {
    req.session.destroy((error) => (error ? reject(error) : resolve()))
  })
}
