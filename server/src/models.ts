import { Schema, model, type InferSchemaType } from 'mongoose'

const highlightSchema = new Schema({ title: { type: String, required: true, trim: true }, body: { type: String, required: true, trim: true } }, { _id: false })
const itinerarySchema = new Schema({ title: { type: String, required: true, trim: true }, body: { type: String, required: true, trim: true } }, { _id: false })

const favoriteSchema = new Schema(
  {
    type: { type: String, enum: ['destination', 'hotel'], required: true },
    slug: { type: String, required: true, trim: true },
  },
  { _id: false },
)

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['customer', 'admin'], default: 'customer', index: true },
    favorites: { type: [favoriteSchema], default: [] },
  },
  { timestamps: true },
)

const destinationSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    region: { type: String, required: true, trim: true },
    photo: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    intro: { type: String, required: true, trim: true },
    bestTime: { type: String, required: true, trim: true },
    gettingThere: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    coordinates: { type: String, required: true, trim: true },
    highlights: { type: [highlightSchema], default: [] },
  },
  { timestamps: true },
)

const tourSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    category: { type: String, enum: ['Günlük', 'Həftəsonu', 'Çoxgünlük'], required: true, index: true },
    days: { type: Number, required: true, min: 1, max: 60 },
    price: { type: Number, required: true, min: 0 },
    rating: { type: Number, default: 5, min: 0, max: 5 },
    reviews: { type: Number, default: 0, min: 0 },
    groupMax: { type: Number, default: 12, min: 1, max: 100 },
    pace: { type: String, enum: ['Rahat', 'Orta', 'Aktiv'], default: 'Rahat' },
    destinations: { type: [String], default: [], index: true },
    photo: { type: String, required: true, trim: true },
    gallery: { type: [String], default: [] },
    route: { type: String, required: true, trim: true },
    highlights: { type: [String], default: [] },
    itinerary: { type: [itinerarySchema], default: [] },
    included: { type: [String], default: [] },
    excluded: { type: [String], default: [] },
    badge: { type: String, trim: true },
    featured: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
)

const hotelSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    place: { type: String, required: true, trim: true },
    destination: { type: String, trim: true, index: true },
    type: { type: String, enum: ['Kurort', 'Butik', 'Şəhər', 'Eko', 'Qonaq evi'], required: true, index: true },
    stars: { type: Number, required: true, min: 1, max: 5 },
    price: { type: Number, required: true, min: 0 },
    rating: { type: Number, default: 8, min: 0, max: 10 },
    reviews: { type: Number, default: 0, min: 0 },
    photo: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    amenities: { type: [String], default: [] },
    address: { type: String, required: true, trim: true },
    badge: { type: String, trim: true },
  },
  { timestamps: true },
)

const bookingSchema = new Schema(
  {
    reference: { type: String, required: true, unique: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    kind: { type: String, enum: ['tour', 'hotel'], default: 'tour', index: true },
    tourSlug: { type: String, trim: true, index: true },
    tourTitle: { type: String, trim: true },
    hotelSlug: { type: String, trim: true, index: true },
    hotelTitle: { type: String, trim: true },
    date: { type: Date },
    checkIn: { type: Date },
    checkOut: { type: Date },
    nights: { type: Number, min: 1 },
    guests: { type: Number, min: 1 },
    roomType: { type: String, trim: true },
    adults: { type: Number, default: 1, min: 1, max: 20 },
    children: { type: Number, default: 0, min: 0, max: 20 },
    total: { type: Number, required: true, min: 0 },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    notes: { type: String, trim: true, maxlength: 1000, default: '' },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'pending', index: true },
  },
  { timestamps: true },
)

const notificationSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    body: { type: String, required: true, trim: true, maxlength: 600 },
    read: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
)

const reviewSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    tourSlug: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true },
    from: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    body: { type: String, required: true, trim: true, maxlength: 2000 },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  },
  { timestamps: true },
)

export const User = model('User', userSchema)
export const Destination = model('Destination', destinationSchema)
export const Tour = model('Tour', tourSchema)
export const Hotel = model('Hotel', hotelSchema)
export const Booking = model('Booking', bookingSchema)
export const Review = model('Review', reviewSchema)
export const Notification = model('Notification', notificationSchema)

export type UserDoc = InferSchemaType<typeof userSchema>
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'
