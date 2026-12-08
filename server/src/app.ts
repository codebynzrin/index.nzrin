import { randomBytes } from 'node:crypto'

import { MongoStore } from 'connect-mongo'
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import session from 'express-session'
import helmet from 'helmet'
import mongoose from 'mongoose'

import { HttpError, errorHandler, notFound, validate } from './middleware/validate'
import { accountRouter } from './routes/account'
import { adminRouter } from './routes/admin'
import { authRouter } from './routes/auth'
import { bookingsRouter } from './routes/bookings'
import { contentRouter } from './routes/content'
import { enquirySchema, subscribeSchema } from './schemas'
import { SESSION_COOKIE, SESSION_MAX_AGE, cookieOptions, sessionSecret } from './session'

export function createApp(uri: string) {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', 1)

  const allowedOrigins = (process.env.CLIENT_ORIGIN ?? 'http://127.0.0.1:5318,http://localhost:5318')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  )
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
        return callback(new HttpError(403, 'Bu mənbədən girişə icazə yoxdur.'))
      },
      credentials: true,
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
      maxAge: 600,
    }),
  )
  app.use(express.json({ limit: '100kb' }))

  app.use(
    session({
      name: SESSION_COOKIE,
      secret: sessionSecret(),
      resave: false,
      saveUninitialized: false,
      rolling: true,
      store: MongoStore.create({
        mongoUrl: uri,
        collectionName: 'sessions',
        ttl: SESSION_MAX_AGE / 1000,
        autoRemove: 'native',
      }),
      cookie: cookieOptions(),
    }),
  )

  const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 500, standardHeaders: 'draft-7', legacyHeaders: false })
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Çox sayda cəhd. 15 dəqiqə sonra yenidən yoxlayın.' },
  })

  app.use('/api', apiLimiter)

  app.get('/api/health', (_req, res) => res.json({ ok: true, db: mongoose.connection.readyState === 1 }))

  app.use('/api/auth/login', authLimiter)
  app.use('/api/auth/register', authLimiter)
  app.use('/api/auth', authRouter)
  app.use('/api', contentRouter)
  app.use('/api/bookings', bookingsRouter)
  app.use('/api/account', accountRouter)
  app.use('/api/admin', adminRouter)

  app.post('/api/enquiries', validate(enquirySchema), (_req, res) => {
    res.status(201).json({ ok: true, reference: `YK-E${randomBytes(3).toString('hex').toUpperCase()}` })
  })

  app.post('/api/subscribe', validate(subscribeSchema), (_req, res) => {
    res.status(201).json({ ok: true })
  })

  app.use('/api', notFound)
  app.use(errorHandler)

  return app
}
