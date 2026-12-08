import { Router } from 'express'
import mongoose from 'mongoose'

import { AuthedRequest, requireAuth } from '../middleware/auth'
import { HttpError, validate } from '../middleware/validate'
import { Destination, Hotel, Notification, User } from '../models'
import { favoriteSchema } from '../schemas'

export const accountRouter = Router()

accountRouter.use(requireAuth)

accountRouter.get('/favorites', (req, res) => {
  return res.json({ favorites: (req as AuthedRequest).user.favorites })
})

accountRouter.post('/favorites', validate(favoriteSchema), async (req, res, next) => {
  try {
    const user = (req as AuthedRequest).user
    const { type, slug } = req.body as { type: 'destination' | 'hotel'; slug: string }
    const exists = type === 'hotel' ? await Hotel.exists({ slug }) : await Destination.exists({ slug })
    if (!exists) throw new HttpError(404, 'Seçilmiş obyekt tapılmadı.')

    const doc = await User.findById(user.id)
    if (!doc) throw new HttpError(404, 'İstifadəçi tapılmadı.')
    if (!doc.favorites.some((favorite) => favorite.type === type && favorite.slug === slug)) {
      doc.favorites.push({ type, slug })
      await doc.save()
    }
    return res.json({ favorites: doc.favorites })
  } catch (error) {
    return next(error)
  }
})

accountRouter.delete('/favorites/:type/:slug', async (req, res, next) => {
  try {
    const user = (req as unknown as AuthedRequest).user
    const { type, slug } = req.params
    if (type !== 'destination' && type !== 'hotel') throw new HttpError(400, 'Yanlış sevimli növü.')
    const doc = await User.findByIdAndUpdate(
      user.id,
      { $pull: { favorites: { type, slug } } },
      { new: true },
    )
    if (!doc) throw new HttpError(404, 'İstifadəçi tapılmadı.')
    return res.json({ favorites: doc.favorites })
  } catch (error) {
    return next(error)
  }
})

accountRouter.get('/notifications', async (req, res, next) => {
  try {
    const user = (req as AuthedRequest).user
    const [notifications, unread] = await Promise.all([
      Notification.find({ user: user.id }).sort({ createdAt: -1 }).limit(50),
      Notification.countDocuments({ user: user.id, read: false }),
    ])
    return res.json({ notifications, unread })
  } catch (error) {
    return next(error)
  }
})

accountRouter.patch('/notifications/read-all', async (req, res, next) => {
  try {
    const user = (req as AuthedRequest).user
    await Notification.updateMany({ user: user.id, read: false }, { $set: { read: true } })
    return res.json({ ok: true })
  } catch (error) {
    return next(error)
  }
})

accountRouter.patch('/notifications/:id/read', async (req, res, next) => {
  try {
    const user = (req as unknown as AuthedRequest).user
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Yanlış bildiriş identifikatoru.')
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: user.id },
      { $set: { read: true } },
      { new: true },
    )
    if (!notification) throw new HttpError(404, 'Bildiriş tapılmadı.')
    return res.json({ notification })
  } catch (error) {
    return next(error)
  }
})
