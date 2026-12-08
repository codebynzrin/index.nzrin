import { z } from 'zod'

const name = z.string().trim().min(2, 'Ad və soyadınızı daxil edin.').max(120, 'Ad çox uzundur.')
const email = z.string().trim().toLowerCase().email('Düzgün e-poçt ünvanı daxil edin.')
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9()\s-]{9,20}$/, 'Düzgün telefon nömrəsi daxil edin (məs. +994501234567).')
const password = z
  .string()
  .min(8, 'Şifrə ən azı 8 simvol olmalıdır.')
  .max(72, 'Şifrə 72 simvoldan uzun ola bilməz.')
  .regex(/[A-Za-zƏəĞğİıÖöŞşÜüÇç]/, 'Şifrədə ən azı bir hərf olmalıdır.')
  .regex(/[0-9]/, 'Şifrədə ən azı bir rəqəm olmalıdır.')

export const registerSchema = z
  .object({
    name,
    email,
    phone,
    password,
    passwordConfirm: z.string(),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: 'Şifrələr uyğun gəlmir.',
    path: ['passwordConfirm'],
  })

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Şifrənizi daxil edin.'),
})

export const profileUpdateSchema = z.object({
  name: name.optional(),
  email: email.optional(),
  phone: phone.optional(),
})

const slug = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9-]{2,80}$/, 'Slug yalnız kiçik hərflər, rəqəmlər və tiredən ibarət olmalıdır.')

const photo = z.string().trim().min(1, 'Foto seçin.')
const highlight = z.object({ title: z.string().trim().min(2).max(120), body: z.string().trim().min(2).max(600) })

export const destinationCreateSchema = z.object({
  slug,
  name: z.string().trim().min(2).max(80),
  region: z.string().trim().min(2).max(80),
  photo,
  summary: z.string().trim().min(10).max(240),
  intro: z.string().trim().min(20).max(4000),
  bestTime: z.string().trim().min(2).max(120),
  gettingThere: z.string().trim().min(2).max(240),
  location: z.string().trim().min(2).max(240),
  coordinates: z.string().trim().regex(/^-?\d{1,3}(\.\d+)?,\s*-?\d{1,3}(\.\d+)?$/, 'Koordinatlar "en, uzunluq" formasında olmalıdır.'),
  highlights: z.array(highlight).max(8).default([]),
})
export const destinationUpdateSchema = destinationCreateSchema.partial()

export const tourCreateSchema = z.object({
  slug,
  title: z.string().trim().min(4).max(160),
  summary: z.string().trim().min(10).max(400),
  category: z.enum(['Günlük', 'Həftəsonu', 'Çoxgünlük']),
  days: z.coerce.number().int().min(1).max(60),
  price: z.coerce.number().min(0).max(100000),
  rating: z.coerce.number().min(0).max(5).default(5),
  reviews: z.coerce.number().int().min(0).default(0),
  groupMax: z.coerce.number().int().min(1).max(100).default(12),
  pace: z.enum(['Rahat', 'Orta', 'Aktiv']).default('Rahat'),
  destinations: z.array(z.string().trim()).default([]),
  photo,
  gallery: z.array(z.string().trim()).default([]),
  route: z.string().trim().min(4).max(240),
  highlights: z.array(z.string().trim().min(2).max(300)).default([]),
  itinerary: z.array(z.object({ title: z.string().trim().min(2).max(120), body: z.string().trim().min(2).max(1200) })).default([]),
  included: z.array(z.string().trim().min(2).max(200)).default([]),
  excluded: z.array(z.string().trim().min(2).max(200)).default([]),
  badge: z.string().trim().max(40).optional(),
  featured: z.boolean().default(false),
})
export const tourUpdateSchema = tourCreateSchema.partial()

export const hotelCreateSchema = z.object({
  slug,
  name: z.string().trim().min(2).max(120),
  place: z.string().trim().min(2).max(80),
  destination: z.string().trim().optional(),
  type: z.enum(['Kurort', 'Butik', 'Şəhər', 'Eko', 'Qonaq evi']),
  stars: z.coerce.number().int().min(1).max(5),
  price: z.coerce.number().min(0).max(100000),
  rating: z.coerce.number().min(0).max(10).default(8),
  reviews: z.coerce.number().int().min(0).default(0),
  photo,
  summary: z.string().trim().min(10).max(400),
  amenities: z.array(z.string().trim().min(1).max(60)).default([]),
  address: z.string().trim().min(4).max(240),
  badge: z.string().trim().max(40).optional(),
})
export const hotelUpdateSchema = hotelCreateSchema.partial()

export const bookingCreateSchema = z.object({
  tour: z.string().trim().min(2, 'Tur seçin.'),
  date: z.coerce.date().refine((d) => !Number.isNaN(d.getTime()), 'Tarix seçin.'),
  adults: z.coerce.number().int().min(1, 'Ən azı bir böyük iştirakçı olmalıdır.').max(20),
  children: z.coerce.number().int().min(0).max(20).default(0),
  name,
  email,
  phone,
  notes: z.string().trim().max(1000).optional().default(''),
})

export const reviewCreateSchema = z.object({
  tour: z.string().trim().min(2),
  from: z.string().trim().max(80).optional(),
  rating: z.coerce.number().int().min(1).max(5),
  title: z.string().trim().min(3).max(120),
  body: z.string().trim().min(20).max(2000),
})

export const favoriteSchema = z.object({
  type: z.enum(['destination', 'hotel']),
  slug: z.string().trim().min(2).max(80),
})

export const hotelBookingCreateSchema = z
  .object({
    hotel: z.string().trim().min(2, 'Otel seçin.'),
    checkIn: z.coerce.date(),
    checkOut: z.coerce.date(),
    guests: z.coerce.number().int().min(1, 'Ən azı bir qonaq olmalıdır.').max(8),
    roomType: z.enum(['standard', 'deluxe', 'suite']),
    notes: z.string().trim().max(1000).optional().default(''),
  })
  .refine((data) => data.checkOut > data.checkIn, {
    message: 'Çıxış tarixi giriş tarixindən sonra olmalıdır.',
    path: ['checkOut'],
  })

export const bookingStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'cancelled', 'completed']),
})

export const enquirySchema = z.object({
  topic: z.string().trim().min(2, 'Mövzu seçin.'),
  tour: z.string().trim().optional(),
  name,
  email,
  phone: z.string().trim().optional().or(z.literal('')),
  month: z.string().trim().optional().or(z.literal('')),
  travellers: z.coerce.number().int().min(1).max(40).optional(),
  budget: z.string().trim().optional().or(z.literal('')),
  message: z.string().trim().min(10, 'Bir az daha ətraflı yazın (ən azı 10 simvol).').max(2000),
})

export const subscribeSchema = z.object({ email })
