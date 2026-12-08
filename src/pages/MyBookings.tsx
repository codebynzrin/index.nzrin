import { CalendarDays, Users } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'

import { Badge, type BadgeTone } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { PageHero } from '../components/PageHero'
import { apiGet, apiPatch } from '../lib/api'
import { useAuth } from '../lib/auth'
import { formatDate, money } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'
type Booking = {
  id: string
  reference: string
  tourSlug: string
  tourTitle: string
  date: string
  adults: number
  children: number
  total: number
  status: BookingStatus
}

const STATUS: Record<BookingStatus, { label: string; tone: BadgeTone }> = {
  pending: { label: 'Gözləmədə', tone: 'peach' },
  confirmed: { label: 'Təsdiqləndi', tone: 'success' },
  cancelled: { label: 'Ləğv edildi', tone: 'danger' },
  completed: { label: 'Tamamlandı', tone: 'neutral' },
}

export function MyBookings() {
  useDocumentTitle('Rezervasiyalarım')
  const navigate = useNavigate()
  const { user, ready } = useAuth()
  const [list, setList] = useState<Booking[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')

  useEffect(() => {
    if (ready && !user) navigate('/giris?next=/rezervasiyalarim', { replace: true })
  }, [ready, user, navigate])

  const load = useCallback(async () => {
    if (!user) return
    setStatus('loading')
    try {
      const res = await apiGet<{ bookings: Booking[] }>('/api/bookings/me')
      setList(res.bookings)
      setStatus('ready')
      setError('')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Rezervasiyalar yüklənmədi.')
    }
  }, [user])

  useEffect(() => {
    void load()
  }, [load])

  async function cancel(booking: Booking) {
    if (!window.confirm(`Rezervasiya ${booking.reference} ləğv edilsin?`)) return
    setBusy(booking.id)
    try {
      await apiPatch(`/api/bookings/${booking.id}/cancel`)
      setList((items) => items.map((item) => (item.id === booking.id ? { ...item, status: 'cancelled' } : item)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rezervasiya ləğv edilə bilmədi.')
    } finally {
      setBusy('')
    }
  }

  return (
    <>
      <PageHero
        photo="qebele"
        size="sm"
        eyebrow="Hesabım"
        title="Rezervasiyalarım"
        lead={user ? `${user.name}, burada bütün səyahət sorğularınızı görə və izləyə bilərsiniz.` : undefined}
        crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Rezervasiyalarım' }]}
      />
      <section className="mx-auto mt-12 max-w-[1100px] px-5 sm:px-8" aria-labelledby="bookings-title">
        <h2 id="bookings-title" className="sr-only">Rezervasiya siyahısı</h2>
        {error && (
          <div role="alert" className="mb-6 flex flex-col items-start gap-3 rounded-[var(--radius-md)] bg-danger-soft p-5 text-[14px] text-danger">
            {error}
            <Button variant="outline" size="sm" onClick={load}>Yenidən yoxla</Button>
          </div>
        )}
        {status === 'loading' ? (
          <div className="flex flex-col gap-4" aria-hidden>
            {[0, 1].map((i) => <div key={i} className="skeleton h-36 rounded-[var(--radius-md)]" />)}
          </div>
        ) : list.length === 0 ? (
          <EmptyState
            icon={<CalendarDays className="size-6" aria-hidden />}
            title="Hələ rezervasiyanız yoxdur"
            body="Turlara baxın və ilk səyahətinizi planlaşdırın — sorğu bir neçə saniyə çəkir."
            action={<ButtonLink to="/turlar">Turlara bax</ButtonLink>}
          />
        ) : (
          <div className="flex flex-col gap-4">
            {list.map((booking) => {
              const info = STATUS[booking.status] ?? STATUS.pending
              return (
                <article key={booking.id} className="flex flex-col gap-4 rounded-[var(--radius-md)] bg-surface p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex min-w-0 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={info.tone}>{info.label}</Badge>
                      <span className="text-[12px] text-body">№ {booking.reference}</span>
                    </div>
                    <h3 className="font-sans text-[17px] font-semibold text-ink">
                      <Link to={`/turlar/${booking.tourSlug}`} className="underline-offset-2 hov:underline">{booking.tourTitle}</Link>
                    </h3>
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-body">
                      <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden />{formatDate(booking.date.slice(0, 10))}</span>
                      <span className="inline-flex items-center gap-1.5"><Users className="size-3.5" aria-hidden />{booking.adults} böyük{booking.children ? `, ${booking.children} uşaq` : ''}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-line pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                    <p className="text-right"><span className="block text-[12px] text-body">Ümumi məbləğ</span><span className="font-sans text-[18px] font-semibold text-ink">{money(booking.total)}</span></p>
                    {booking.status === 'pending' || booking.status === 'confirmed' ? (
                      <Button variant="ghost" size="sm" loading={busy === booking.id} onClick={() => cancel(booking)}>Ləğv et</Button>
                    ) : null}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}
