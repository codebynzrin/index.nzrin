import { CheckCircle2, LogIn } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import type { Hotel } from '../content/hotels'
import { apiPost } from '../lib/api'
import { useAuth } from '../lib/auth'
import { money } from '../lib/format'
import { ROOM_TYPES, addDays, hotelQuote, nightsBetween, roomByKey } from '../lib/rooms'
import { Button } from './Button'
import { Counter } from './Counter'
import { Field, FormMessage, Input, Select, Textarea } from './Field'
import { Modal } from './Modal'

type CreatedBooking = { reference: string; total: number; nights: number; status: string }

export function HotelBookingDialog({ hotel, open, onClose }: { hotel: Hotel; open: boolean; onClose: () => void }) {
  const { user } = useAuth()
  const today = new Date().toISOString().slice(0, 10)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [roomType, setRoomType] = useState(ROOM_TYPES[0].key)
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [created, setCreated] = useState<CreatedBooking | null>(null)

  const nights = nightsBetween(checkIn, checkOut)
  const { rooms, total } = hotelQuote(hotel.price, nights, guests, roomType)
  const room = roomByKey(roomType)

  const close = () => {
    onClose()
    setCreated(null)
    setFormError('')
    setErrors({})
    setCheckIn('')
    setCheckOut('')
    setGuests(2)
    setRoomType(ROOM_TYPES[0].key)
    setNotes('')
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!user) return
    setFormError('')
    setErrors({})
    if (!checkIn) return setErrors({ checkIn: 'Giriş tarixini seçin.' })
    if (!checkOut || nights < 1) return setErrors({ checkOut: 'Çıxış tarixi girişdən sonra olmalıdır.' })
    setLoading(true)
    try {
      const res = await apiPost<{ booking: CreatedBooking }>('/api/bookings/hotel', {
        hotel: hotel.slug,
        checkIn,
        checkOut,
        guests,
        roomType,
        notes,
      })
      setCreated(res.booking)
    } catch (error) {
      const apiError = error as { message?: string; fieldErrors?: Record<string, string> }
      setFormError(apiError.message ?? 'Rezervasiya alınmadı.')
      if (apiError.fieldErrors) setErrors(apiError.fieldErrors)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={close} title="Otel rezervasiyası" description={`${hotel.name} · ${hotel.place}`}>
      {!user ? (
        <div className="flex flex-col items-start gap-4">
          <p className="text-[14px] leading-relaxed text-body">Rezervasiya üçün hesabınıza daxil olmalısınız. Girişdən sonra otellər səhifəsinə qayıdacaqsınız.</p>
          <Link to="/giris?next=/oteller" className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-[14px] font-medium text-white hov:bg-brand-2">
            <LogIn className="size-4" aria-hidden />
            Daxil ol
          </Link>
          <p className="text-[13px] text-body">Hesabınız yoxdur? <Link to="/qeydiyyat?next=/oteller" className="font-semibold text-ink underline underline-offset-2">Qeydiyyatdan keçin</Link></p>
        </div>
      ) : created ? (
        <div className="flex flex-col items-start gap-4">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-success-soft text-success">
            <CheckCircle2 className="size-6" aria-hidden />
          </span>
          <div>
            <p className="font-sans text-[18px] font-semibold text-ink">Otel rezervasiyanız qeydə alındı</p>
            <p className="mt-1 text-[14px] text-body">Nömrə: <span className="font-semibold text-ink">{created.reference}</span> · {created.nights} gecə · Məbləğ: {money(created.total)}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-body">Komandamız 24 saat ərzində sizinlə əlaqə saxlayıb rezervasiyanı təsdiqləyəcək.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/hesab?tab=orders" className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-[13px] font-medium text-white">Sifarişlərimə bax</Link>
            <Button variant="outline" size="sm" onClick={close}>Bağla</Button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Giriş tarixi" error={errors.checkIn}>
              <Input type="date" min={today} value={checkIn} onChange={(e) => { setCheckIn(e.target.value); if (checkOut && e.target.value >= checkOut) setCheckOut(addDays(e.target.value, 1)); setErrors({}) }} />
            </Field>
            <Field label="Çıxış tarixi" error={errors.checkOut}>
              <Input type="date" min={checkIn ? addDays(checkIn, 1) : addDays(today, 1)} value={checkOut} onChange={(e) => { setCheckOut(e.target.value); setErrors({}) }} />
            </Field>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-paper px-4">
            <Counter label="Qonaq sayı" value={guests} min={1} max={8} onChange={setGuests} />
          </div>
          <Field label="Otaq növü" error={errors.roomType}>
            <Select value={roomType} onChange={(e) => setRoomType(e.target.value as typeof roomType)}>
              {ROOM_TYPES.map((type) => <option key={type.key} value={type.key}>{type.label} · {type.capacity} nəfər</option>)}
            </Select>
          </Field>
          <Field label="Qeyd" optional error={errors.notes}>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Erkən giriş, yuxarı mərtəbə, transfer…" className="min-h-20" />
          </Field>
          <div className="flex flex-col gap-1 rounded-[var(--radius-sm)] bg-brand-soft px-4 py-3">
            <div className="flex items-center justify-between text-[13px] text-brand-2">
              <span>{room.label} · {rooms} otaq · {Math.max(0, nights)} gecə</span>
              <span className="font-sans text-[18px] font-semibold text-ink">{money(total)}</span>
            </div>
            <p className="text-[12px] text-brand-2">{money(hotel.price)} / gecə / otaq · qonaq başına deyil</p>
          </div>
          {formError && <FormMessage tone="error">{formError}</FormMessage>}
          <Button type="submit" size="lg" loading={loading} className="w-full">Rezervasiyanı göndər</Button>
          <p className="text-center text-[12px] text-body">Onlayn ödəniş yoxdur. Rezervasiya komanda tərəfindən təsdiqlənir.</p>
        </form>
      )}
    </Modal>
  )
}
