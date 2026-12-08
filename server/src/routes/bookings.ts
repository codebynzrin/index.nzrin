import { randomBytes } from 'node:crypto'

import { Router } from 'express'
import mongoose from 'mongoose'

import { AuthedRequest, requireAuth } from '../middleware/auth'
import { HttpError, validate } from '../middleware/validate'
import { Booking, Hotel, Tour } from '../models'
import { notify } from '../notify'
import { hotelTotal, nightsBetween, roomByKey } from '../rooms'
import { bookingCreateSchema, hotelBookingCreateSchema } from '../schemas'

export const bookingsRouter = Router()

bookingsRouter.use(requireAuth)

const startOfDay = (date: Date) => {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

const reference = () => `YK-${randomBytes(3).toString('hex').toUpperCase()}`

bookingsRouter.post('/', validate(bookingCreateSchema), async (req, res, next) => {
  try {
    const user = (req as AuthedRequest).user
    const { tour: tourSlug, date, adults, children, name, email, phone, notes } = req.body as {
      tour: string
      date: Date
      adults: number
      children: number
      name: string
      email: string
      phone: string
      notes: string
    }
    const tour = await Tour.findOne({ slug: tourSlug })
    if (!tour) throw new HttpError(404, 'Tur tapılmadı.')

    const today = startOfDay(new Date())
    if (startOfDay(date) < today) throw new HttpError(422, 'Keçmiş tarixə rezervasiya mümkün deyil.', { date: 'Gələcək tarix seçin.' })

    const total = Math.round(tour.price * adults + tour.price * 0.75 * children)
    const booking = await Booking.create({
      reference: reference(),
      user: user.id,
      kind: 'tour',
      tourSlug: tour.slug,
      tourTitle: tour.title,
      date,
      adults,
      children,
      total,
      name,
      email,
      phone,
      notes,
      status: 'pending',
    })
    await notify(user.id, 'Tur rezervasiyası qeydə alındı', `${tour.title} · ${booking.reference}. Komanda 24 saat ərzində təsdiqləyəcək.`)
    return res.status(201).json({ booking })
  } catch (error) {
    return next(error)
  }
})

bookingsRouter.post('/hotel', validate(hotelBookingCreateSchema), async (req, res, next) => {
  try {
    const user = (req as AuthedRequest).user
    const { hotel: hotelSlug, checkIn, checkOut, guests, roomType, notes } = req.body as {
      hotel: string
      checkIn: Date
      checkOut: Date
      guests: number
      roomType: string
      notes: string
    }
    const hotel = await Hotel.findOne({ slug: hotelSlug })
    if (!hotel) throw new HttpError(404, 'Otel tapılmadı.')

    const inDate = startOfDay(checkIn)
    const outDate = startOfDay(checkOut)
    const today = startOfDay(new Date())
    if (inDate < today) throw new HttpError(422, 'Keçmiş tarixə rezervasiya mümkün deyil.', { checkIn: 'Gələcək giriş tarixi seçin.' })
    const nights = nightsBetween(inDate, outDate)
    if (nights < 1) throw new HttpError(422, 'Ən azı bir gecəlik rezervasiya seçin.', { checkOut: 'Çıxış tarixi girişdən sonra olmalıdır.' })

    const { rooms, total } = hotelTotal(hotel.price, nights, guests, roomType)
    const booking = await Booking.create({
      reference: reference(),
      user: user.id,
      kind: 'hotel',
      hotelSlug: hotel.slug,
      hotelTitle: hotel.name,
      checkIn: inDate,
      checkOut: outDate,
      nights,
      guests,
      roomType: roomByKey(roomType).label,
      adults: guests,
      total,
      name: user.name,
      email: user.email,
      phone: user.phone,
      notes,
      status: 'pending',
    })
    await notify(
      user.id,
      'Otel rezervasiyası qeydə alındı',
      `${hotel.name} · ${nights} gecə · ${rooms} otaq · ${booking.reference}. Komanda 24 saat ərzində təsdiqləyəcək.`,
    )
    return res.status(201).json({ booking })
  } catch (error) {
    return next(error)
  }
})

bookingsRouter.get('/me', async (req, res, next) => {
  try {
    const user = (req as AuthedRequest).user
    const bookings = await Booking.find({ user: user.id }).sort({ createdAt: -1 })
    return res.json({ bookings })
  } catch (error) {
    return next(error)
  }
})

bookingsRouter.patch('/:id/cancel', async (req, res, next) => {
  try {
    const user = (req as unknown as AuthedRequest).user
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Yanlış rezervasiya identifikatoru.')
    const booking = await Booking.findById(req.params.id)
    if (!booking) throw new HttpError(404, 'Rezervasiya tapılmadı.')
    if (String(booking.user) !== user.id && user.role !== 'admin') throw new HttpError(403, 'Bu rezervasiyanı ləğv edə bilməzsiniz.')
    if (booking.status === 'cancelled') throw new HttpError(409, 'Rezervasiya artıq ləğv edilib.')
    if (booking.status === 'completed') throw new HttpError(409, 'Tamamlanmış rezervasiya ləğv edilə bilməz.')
    booking.status = 'cancelled'
    await booking.save()
    await notify(user.id, 'Rezervasiya ləğv edildi', `${booking.kind === 'hotel' ? booking.hotelTitle : booking.tourTitle} · ${booking.reference}.`)
    return res.json({ booking })
  } catch (error) {
    return next(error)
  }
})
