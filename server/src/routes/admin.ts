import { Router } from 'express'
import mongoose, { type Model } from 'mongoose'
import type { ZodTypeAny } from 'zod'

import { requireAuth, requireRole } from '../middleware/auth'
import { HttpError, validate } from '../middleware/validate'
import { Booking, Destination, Hotel, Review, Tour, User } from '../models'
import { notify } from '../notify'
import { syncTourRating } from '../reviews'
import {
  bookingStatusSchema,
  destinationCreateSchema,
  destinationUpdateSchema,
  hotelCreateSchema,
  hotelUpdateSchema,
  tourCreateSchema,
  tourUpdateSchema,
} from '../schemas'

export const adminRouter = Router()

adminRouter.use(requireAuth, requireRole('admin'))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function resourceRoutes(path: string, ModelRef: Model<any>, createSchema: ZodTypeAny, updateSchema: ZodTypeAny) {
  const router = Router()

  router.get('/', async (_req, res, next) => {
    try {
      return res.json({ items: await ModelRef.find().sort({ createdAt: 1 }) })
    } catch (error) {
      return next(error)
    }
  })

  router.post('/', validate(createSchema), async (req, res, next) => {
    try {
      const created = await ModelRef.create(req.body)
      return res.status(201).json({ item: created })
    } catch (error) {
      return next(error)
    }
  })

  router.patch('/:slug', validate(updateSchema), async (req, res, next) => {
    try {
      const updated = await ModelRef.findOneAndUpdate(
        { slug: req.params.slug },
        { $set: req.body },
        { new: true, runValidators: true },
      )
      if (!updated) throw new HttpError(404, `${path} qeydi tapılmadı.`)
      return res.json({ item: updated })
    } catch (error) {
      return next(error)
    }
  })

  router.delete('/:slug', async (req, res, next) => {
    try {
      const deleted = await ModelRef.findOneAndDelete({ slug: req.params.slug })
      if (!deleted) throw new HttpError(404, `${path} qeydi tapılmadı.`)
      return res.json({ ok: true })
    } catch (error) {
      return next(error)
    }
  })

  return router
}

adminRouter.use('/destinations', resourceRoutes('Məkan', Destination, destinationCreateSchema, destinationUpdateSchema))
adminRouter.use('/tours', resourceRoutes('Tur', Tour, tourCreateSchema, tourUpdateSchema))
adminRouter.use('/hotels', resourceRoutes('Otel', Hotel, hotelCreateSchema, hotelUpdateSchema))

adminRouter.get('/bookings', async (_req, res, next) => {
  try {
    const bookings = await Booking.find().populate('user', 'name email phone').sort({ createdAt: -1 })
    return res.json({ bookings })
  } catch (error) {
    return next(error)
  }
})

adminRouter.patch('/bookings/:id', validate(bookingStatusSchema), async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Yanlış rezervasiya identifikatoru.')
    const booking = await Booking.findByIdAndUpdate(req.params.id, { $set: { status: req.body.status } }, { new: true, runValidators: true })
    if (!booking) throw new HttpError(404, 'Rezervasiya tapılmadı.')

    const labels: Record<string, string> = {
      pending: 'Rezervasiyanız yenidən gözləmə statusuna keçirildi',
      confirmed: 'Rezervasiyanız təsdiqləndi',
      cancelled: 'Rezervasiyanız ləğv edildi',
      completed: 'Rezervasiyanız tamamlandı',
    }
    await notify(
      String(booking.user),
      'Rezervasiya statusu yeniləndi',
      `${booking.kind === 'hotel' ? booking.hotelTitle : booking.tourTitle} · ${booking.reference}: ${labels[req.body.status] ?? req.body.status}.`,
    )
    return res.json({ booking })
  } catch (error) {
    return next(error)
  }
})

adminRouter.get('/customers', async (_req, res, next) => {
  try {
    const customers = await User.find({ role: 'customer' }).select('name email phone createdAt').sort({ createdAt: -1 })
    const counts = await Booking.aggregate<{ _id: mongoose.Types.ObjectId; count: number }>([
      { $group: { _id: '$user', count: { $sum: 1 } } },
    ])
    const byUser = new Map(counts.map((row) => [String(row._id), row.count]))
    return res.json({
      customers: customers.map((customer) => ({
        id: String(customer._id),
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        createdAt: customer.createdAt,
        bookings: byUser.get(String(customer._id)) ?? 0,
      })),
    })
  } catch (error) {
    return next(error)
  }
})

adminRouter.delete('/reviews/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Yanlış rəy identifikatoru.')
    const review = await Review.findByIdAndDelete(req.params.id)
    if (!review) throw new HttpError(404, 'Rəy tapılmadı.')
    await syncTourRating(review.tourSlug)
    return res.json({ ok: true })
  } catch (error) {
    return next(error)
  }
})

adminRouter.get('/reviews', async (_req, res, next) => {
  try {
    return res.json({ reviews: await Review.find().sort({ createdAt: -1 }) })
  } catch (error) {
    return next(error)
  }
})
