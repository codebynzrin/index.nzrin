import { CheckCircle2, LogIn } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import type { Tour } from '../content/tours'
import { apiPost } from '../lib/api'
import { useAuth } from '../lib/auth'
import { money } from '../lib/format'
import { Button } from './Button'
import { Counter } from './Counter'
import { Field, FormMessage, Input, Textarea } from './Field'
import { Modal } from './Modal'

type CreatedBooking = { reference: string; total: number; date: string; status: string }

/** Booking form: requires a signed-in customer, then POSTs /api/bookings. */
export function BookingDialog({ tour, open, onClose }: { tour: Tour; open: boolean; onClose: () => void }) {
  const { user } = useAuth()
  const [date, setDate] = useState('')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [created, setCreated] = useState<CreatedBooking | null>(null)

  const total = Math.round(tour.price * adults + tour.price * 0.75 * children)
  const today = new Date().toISOString().slice(0, 10)

  const close = () => {
    onClose()
    setCreated(null)
    setFormError('')
    setErrors({})
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!user) return
    setFormError('')
    setErrors({})
    if (!date) {
      setErrors({ date: 'Tarix seçin.' })
      return
    }
    setLoading(true)
    try {
      const res = await apiPost<{ booking: CreatedBooking }>('/api/bookings', {
        tour: tour.slug,
        date,
        adults,
        children,
        name: user.name,
        email: user.email,
        phone: user.phone,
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
    <Modal open={open} onClose={close} title="Rezervasiya sorğusu" description={tour.title}>
      {!user ? (
        <div className="flex flex-col items-start gap-4">
          <p className="text-[14px] leading-relaxed text-body">Rezervasiya üçün hesabınıza daxil olmalısınız. Girişdən sonra bu səhifəyə qayıdacaqsınız.</p>
          <Link
            to={`/giris?next=${encodeURIComponent(`/turlar/${tour.slug}`)}`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-[14px] font-medium text-white hov:bg-brand-2"
          >
            <LogIn className="size-4" aria-hidden />
            Daxil ol
          </Link>
          <p className="text-[13px] text-body">Hesabınız yoxdur? <Link to="/qeydiyyat" className="font-semibold text-ink underline underline-offset-2">Qeydiyyatdan keçin</Link></p>
        </div>
      ) : created ? (
        <div className="flex flex-col items-start gap-4">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-success-soft text-success">
            <CheckCircle2 className="size-6" aria-hidden />
          </span>
          <div>
            <p className="font-sans text-[18px] font-semibold text-ink">Rezervasiyanız qeydə alındı</p>
            <p className="mt-1 text-[14px] text-body">Nömrə: <span className="font-semibold text-ink">{created.reference}</span> · Məbləğ: {money(created.total)}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-body">Komandamız 24 saat ərzində sizinlə əlaqə saxlayıb təsdiq edəcək.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/rezervasiyalarim" className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-[13px] font-medium text-white">Rezervasiyalarıma bax</Link>
            <Button variant="outline" size="sm" onClick={close}>Bağla</Button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <Field label="Səyahət tarixi" error={errors.date}>
            <Input type="date" min={today} value={date} onChange={(e) => { setDate(e.target.value); setErrors({}) }} />
          </Field>
          <div className="rounded-[var(--radius-sm)] bg-paper px-4">
            <Counter label="Böyüklər" value={adults} min={1} max={tour.groupMax} onChange={setAdults} />
            <Counter label="Uşaqlar (6–12)" note="Böyük qiymətinin 75%-i" value={children} min={0} max={6} onChange={setChildren} />
          </div>
          <Field label="Qeyd" optional error={errors.notes}>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Xüsusi istəklər, hava limanı transferi…" className="min-h-20" />
          </Field>
          <div className="flex items-center justify-between rounded-[var(--radius-sm)] bg-brand-soft px-4 py-3">
            <span className="text-[13px] text-brand-2">Təxmini məbləğ</span>
            <span className="font-sans text-[18px] font-semibold text-ink">{money(total)}</span>
          </div>
          {formError && <FormMessage tone="error">{formError}</FormMessage>}
          <Button type="submit" size="lg" loading={loading} className="w-full">Rezervasiya göndər</Button>
          <p className="text-center text-[12px] text-body">Onlayn ödəniş yoxdur. Rezervasiya komanda tərəfindən təsdiqlənir.</p>
        </form>
      )}
    </Modal>
  )
}
