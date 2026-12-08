import bcrypt from 'bcryptjs'
import { Router } from 'express'

import { AuthedRequest, publicUser, requireAuth } from '../middleware/auth'
import { HttpError, validate } from '../middleware/validate'
import { User } from '../models'
import { loginSchema, profileUpdateSchema, registerSchema } from '../schemas'
import { SESSION_COOKIE, endSession, startSession } from '../session'

export const authRouter = Router()

authRouter.post('/register', validate(registerSchema), async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body as { name: string; email: string; phone: string; password: string }
    const existing = await User.findOne({ email })
    if (existing) throw new HttpError(409, 'Bu e-poçt ilə hesab artıq mövcuddur.', { email: 'Bu e-poçt ilə hesab artıq mövcuddur.' })

    const passwordHash = await bcrypt.hash(password, 12)
    const user = await User.create({ name, email, phone, passwordHash, role: 'customer' })
    await startSession(req, String(user._id))
    return res.status(201).json({ user: publicUser(user) })
  } catch (error) {
    return next(error)
  }
})

authRouter.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body as { email: string; password: string }
    const user = await User.findOne({ email }).select('+passwordHash')
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new HttpError(401, 'E-poçt və ya şifrə yanlışdır.')
    }
    await startSession(req, String(user._id))
    return res.json({ user: publicUser(user) })
  } catch (error) {
    return next(error)
  }
})

authRouter.get('/me', requireAuth, (req, res) => {
  return res.json({ user: (req as AuthedRequest).user })
})

authRouter.patch('/me', requireAuth, validate(profileUpdateSchema), async (req, res, next) => {
  try {
    const current = (req as AuthedRequest).user
    const { name, email, phone } = req.body as { name?: string; email?: string; phone?: string }
    if (email && email !== current.email) {
      const taken = await User.exists({ email, _id: { $ne: current.id } })
      if (taken) throw new HttpError(409, 'Bu e-poçt başqa hesabda istifadə olunur.', { email: 'Bu e-poçt artıq istifadə olunur.' })
    }
    const user = await User.findByIdAndUpdate(
      current.id,
      { $set: { ...(name ? { name } : {}), ...(email ? { email } : {}), ...(phone ? { phone } : {}) } },
      { new: true, runValidators: true },
    )
    if (!user) throw new HttpError(404, 'İstifadəçi tapılmadı.')
    return res.json({ user: publicUser(user) })
  } catch (error) {
    return next(error)
  }
})

authRouter.post('/logout', async (req, res, next) => {
  try {
    await endSession(req)
    res.clearCookie(SESSION_COOKIE, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' })
    return res.json({ ok: true })
  } catch (error) {
    return next(error)
  }
})
