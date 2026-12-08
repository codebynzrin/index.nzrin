import bcrypt from 'bcryptjs'

import { DESTINATIONS } from '../../src/content/destinations'
import { HOTELS } from '../../src/content/hotels'
import { REVIEWS } from '../../src/content/reviews'
import { TOURS } from '../../src/content/tours'
import { Booking, Destination, Hotel, Notification, Review, Tour, User } from './models'

/** Creates the demo admin and customer accounts if they are missing. */
async function ensureAccounts() {
  const adminEmail = (process.env.ADMIN_EMAIL ?? 'admin@yelpkamp.az').toLowerCase()
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'Admin123!'
  const customerEmail = (process.env.DEMO_EMAIL ?? 'aysel@example.com').toLowerCase()
  const customerPassword = process.env.DEMO_PASSWORD ?? 'Customer123!'

  if (!(await User.exists({ email: adminEmail }))) {
    await User.create({
      name: 'YELP KAMP Admin',
      email: adminEmail,
      phone: '+994501112233',
      passwordHash: await bcrypt.hash(adminPassword, 12),
      role: 'admin',
    })
  }
  if (!(await User.exists({ email: customerEmail }))) {
    await User.create({
      name: 'Aysel Məmmədova',
      email: customerEmail,
      phone: '+994551234567',
      passwordHash: await bcrypt.hash(customerPassword, 12),
      role: 'customer',
    })
  }
}

async function seedContent() {
  await Destination.bulkWrite(
    DESTINATIONS.map((destination) => ({
      updateOne: { filter: { slug: destination.slug }, update: { $set: destination }, upsert: true },
    })),
  )
  await Tour.bulkWrite(
    TOURS.map((tour) => ({
      updateOne: { filter: { slug: tour.slug }, update: { $set: tour }, upsert: true },
    })),
  )
  await Hotel.bulkWrite(
    HOTELS.map((hotel) => ({
      updateOne: { filter: { slug: hotel.slug }, update: { $set: hotel }, upsert: true },
    })),
  )

  const existingReviews = await Review.countDocuments()
  if (existingReviews === 0) {
    await Review.insertMany(
      REVIEWS.map(({ tour, ...rest }) => ({
        ...rest,
        tourSlug: tour,
      })),
    )
  }
}

/** Adds one confirmed booking so the customer and admin views start with data. */
async function seedBooking() {
  if ((await Booking.countDocuments()) > 0) return
  const [customer, tour] = await Promise.all([User.findOne({ role: 'customer' }), Tour.findOne().sort({ createdAt: 1 })])
  if (!customer || !tour) return
  const date = new Date()
  date.setDate(date.getDate() + 21)
  await Booking.create({
    reference: 'YK-DEMO1',
    user: customer._id,
    kind: 'tour',
    tourSlug: tour.slug,
    tourTitle: tour.title,
    date,
    adults: 2,
    children: 0,
    total: tour.price * 2,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    notes: 'Demo rezervasiya',
    status: 'confirmed',
  })
}

/** Demo favorites, notifications and one hotel booking for the demo customer. */
async function seedEngagement() {
  const customer = await User.findOne({ role: 'customer' })
  if (!customer) return

  if (customer.favorites.length === 0) {
    const [destination, hotel] = await Promise.all([Destination.findOne().sort({ createdAt: 1 }), Hotel.findOne().sort({ createdAt: 1 })])
    if (destination) customer.favorites.push({ type: 'destination', slug: destination.slug })
    if (hotel) customer.favorites.push({ type: 'hotel', slug: hotel.slug })
    await customer.save()
  }

  if ((await Notification.countDocuments({ user: customer._id })) === 0) {
    await Notification.insertMany([
      { user: customer._id, title: 'Xoş gəldiniz!', body: 'Hesabınız hazırdır. Sevimli məkanları və otelləri yadda saxlayın.', read: false },
      { user: customer._id, title: 'Rezervasiyanız təsdiqləndi', body: 'YK-DEMO1 nömrəli tur rezervasiyası təsdiqləndi.', read: false },
    ])
  }

  if ((await Booking.countDocuments({ kind: 'hotel' })) === 0) {
    const hotel = await Hotel.findOne().sort({ createdAt: 1 })
    if (!hotel) return
    const checkIn = new Date()
    checkIn.setDate(checkIn.getDate() + 30)
    const checkOut = new Date(checkIn)
    checkOut.setDate(checkOut.getDate() + 3)
    await Booking.create({
      reference: 'YK-DEMOH',
      user: customer._id,
      kind: 'hotel',
      hotelSlug: hotel.slug,
      hotelTitle: hotel.name,
      checkIn,
      checkOut,
      nights: 3,
      guests: 2,
      roomType: 'Deluxe otaq',
      adults: 2,
      children: 0,
      total: Math.round(hotel.price * 3 * 1.35),
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      notes: 'Demo otel rezervasiyası',
      status: 'pending',
    })
  }
}

/** Seeds everything that is missing; safe to call on every server start. */
export async function seedIfEmpty() {
  const empty = (await Destination.countDocuments()) === 0
  if (empty) {
    await seedContent()
    console.log('[seed] demo məkanlar, turlar, otellər və rəylər əlavə edildi')
  }
  await ensureAccounts()
  await seedBooking()
  await seedEngagement()
}

/** Full seed used by `bun run seed`; pass reset to rebuild the content collections. */
export async function seedAll({ reset = false }: { reset?: boolean } = {}) {
  if (reset) {
    await Promise.all([Destination.deleteMany({}), Tour.deleteMany({}), Hotel.deleteMany({}), Review.deleteMany({}), Booking.deleteMany({})])
  }
  await seedContent()
  await ensureAccounts()
  await seedBooking()
  await seedEngagement()
  return {
    destinations: await Destination.countDocuments(),
    tours: await Tour.countDocuments(),
    hotels: await Hotel.countDocuments(),
    reviews: await Review.countDocuments(),
    users: await User.countDocuments(),
    bookings: await Booking.countDocuments(),
  }
}
