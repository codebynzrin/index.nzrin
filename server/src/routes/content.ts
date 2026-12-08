import { Router } from 'express'

import { AuthedRequest, requireAuth } from '../middleware/auth'
import { HttpError, validate } from '../middleware/validate'
import { Destination, Hotel, Review, Tour } from '../models'
import { notify } from '../notify'
import { syncTourRating } from '../reviews'
import { reviewCreateSchema } from '../schemas'

export const contentRouter = Router()

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

async function reviewsWithTourTitle() {
  const [reviews, tours] = await Promise.all([Review.find().sort({ createdAt: 1 }), Tour.find().select('slug title')])
  const titles = new Map(tours.map((t) => [t.slug, t.title]))
  return reviews.map((review) => ({ ...review.toJSON(), tourTitle: titles.get(review.tourSlug) }))
}

contentRouter.get('/bootstrap', async (_req, res, next) => {
  try {
    const [destinations, tours, hotels, reviews] = await Promise.all([
      Destination.find().sort({ createdAt: 1 }),
      Tour.find().sort({ createdAt: 1 }),
      Hotel.find().sort({ createdAt: 1 }),
      reviewsWithTourTitle(),
    ])
    return res.json({ destinations, tours, hotels, reviews })
  } catch (error) {
    return next(error)
  }
})

contentRouter.get('/destinations', async (_req, res, next) => {
  try {
    return res.json({ destinations: await Destination.find().sort({ createdAt: 1 }) })
  } catch (error) {
    return next(error)
  }
})

contentRouter.get('/destinations/:slug', async (req, res, next) => {
  try {
    const destination = await Destination.findOne({ slug: req.params.slug })
    if (!destination) throw new HttpError(404, 'Məkan tapılmadı.')
    return res.json({ destination })
  } catch (error) {
    return next(error)
  }
})

contentRouter.get('/tours', async (req, res, next) => {
  try {
    const filter: Record<string, unknown> = {}
    if (typeof req.query.category === 'string' && req.query.category) filter.category = req.query.category
    if (typeof req.query.destination === 'string' && req.query.destination) filter.destinations = req.query.destination
    if (typeof req.query.q === 'string' && req.query.q.trim()) {
      const rx = new RegExp(escapeRegex(req.query.q.trim()), 'i')
      filter.$or = [{ title: rx }, { summary: rx }, { route: rx }]
    }
    return res.json({ tours: await Tour.find(filter).sort({ createdAt: 1 }) })
  } catch (error) {
    return next(error)
  }
})

contentRouter.get('/tours/:slug', async (req, res, next) => {
  try {
    const tour = await Tour.findOne({ slug: req.params.slug })
    if (!tour) throw new HttpError(404, 'Tur tapılmadı.')
    return res.json({ tour })
  } catch (error) {
    return next(error)
  }
})

contentRouter.get('/hotels', async (req, res, next) => {
  try {
    const filter: Record<string, unknown> = {}
    if (typeof req.query.destination === 'string' && req.query.destination) filter.destination = req.query.destination
    if (typeof req.query.type === 'string' && req.query.type) filter.type = req.query.type
    return res.json({ hotels: await Hotel.find(filter).sort({ createdAt: 1 }) })
  } catch (error) {
    return next(error)
  }
})

contentRouter.get('/reviews', async (req, res, next) => {
  try {
    const filter: Record<string, unknown> = {}
    if (typeof req.query.tour === 'string' && req.query.tour) filter.tourSlug = req.query.tour
    const reviews = await Review.find(filter).sort({ createdAt: 1 })
    return res.json({ reviews })
  } catch (error) {
    return next(error)
  }
})

contentRouter.post('/reviews', requireAuth, validate(reviewCreateSchema), async (req, res, next) => {
  try {
    const user = (req as AuthedRequest).user
    const { tour: tourSlug, from, rating, title, body } = req.body as {
      tour: string
      from?: string
      rating: number
      title: string
      body: string
    }
    const tour = await Tour.findOne({ slug: tourSlug })
    if (!tour) throw new HttpError(404, 'Tur tapılmadı.')
    const review = await Review.create({
      user: user.id,
      tourSlug,
      name: user.name,
      from: from || 'YELP KAMP müştərisi',
      rating,
      title,
      body,
      date: new Date().toISOString().slice(0, 10),
    })
    await syncTourRating(tourSlug)
    await notify(user.id, 'Rəyiniz yayımlandı', `${tour.title} üçün rəyiniz üçün təşəkkür edirik.`)
    return res.status(201).json({ review })
  } catch (error) {
    return next(error)
  }
})
