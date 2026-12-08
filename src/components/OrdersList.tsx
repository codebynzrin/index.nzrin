import { BedDouble, CalendarDays, MapPin, Users } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'

import { apiGet, apiPatch } from '../lib/api'
import { formatDate, money } from '../lib/format'
import { Badge, type BadgeTone } from './Badge'
import { Button, ButtonLink } from './Button'
import { EmptyState } from './EmptyState'

export type OrderStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'
export type Order = {
  id: string
  kind: 'tour' | 'hotel'
  reference: string
  tourSlug?: string
  tourTitle?: string
  hotelSlug?: string
  hotelTitle?: string
  date?: string
  checkIn?: string
  checkOut?: string
  nights?: number
  guests?: number
  roomType?: string
  adults: number
  children: number
  total: number
  status: OrderStatus
  createdAt?: string
}

const STATUS: Record<OrderStatus, { label: string; tone: BadgeTone }> = {
  pending: { label: 'Gözləmədə', tone: 'peach' },
  confirmed: { label: 'Təsdiqləndi', tone: 'success' },
  cancelled: { label: 'Ləğv edildi', tone: 'danger' },
  completed: { label: 'Tamamlandı', tone: 'neutral' },
}

export function OrdersList() {
  const [list, setList] = useState<Order[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')

  const load = useCallback(async () => {
    setStatus('loading')
    try {
      const res = await apiGet<{ bookings: Order[] }>('/api/bookings/me')
      setList(res.bookings)
      setStatus('ready')
      setError('')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Sifarişlər yüklənmədi.')
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  async function cancel(order: Order) {
    if (!window.confirm(`${order.reference} nömrəli rezervasiya ləğv edilsin?`)) return
    setBusy(order.id)
    try {
      await apiPatch(`/api/bookings/${order.id}/cancel`)
      setList((items) => items.map((item) => (item.id === order.id ? { ...item, status: 'cancelled' } : item)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rezervasiya ləğv edilə bilmədi.')
    } finally {
      setBusy('')
    }
  }

  if (status === 'loading') {
    return (
      <div className="flex flex-col gap-4" aria-hidden>
        {[0, 1].map((i) => <div key={i} className="skeleton h-36 rounded-[var(--radius-md)]" />)}
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 rounded-[var(--radius-md)] bg-danger-soft p-5 text-[14px] text-danger">
        {error}
        <Button variant="outline" size="sm" onClick={load}>Yenidən yoxla</Button>
      </div>
    )
  }

  if (list.length === 0) {
    return (
      <EmptyState
        icon={<CalendarDays className="size-6" aria-hidden />}
        title="Hələ sifarişiniz yoxdur"
        body="Turlara və ya otellərə baxın — rezervasiya bir neçə saniyə çəkir."
        action={<ButtonLink to="/turlar">Turlara bax</ButtonLink>}
      />
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {error && <p role="alert" className="rounded-[var(--radius-sm)] bg-danger-soft px-4 py-3 text-[14px] text-danger">{error}</p>}
      {list.map((order) => {
        const info = STATUS[order.status] ?? STATUS.pending
        const isHotel = order.kind === 'hotel'
        return (
          <article key={order.id} className="flex flex-col gap-4 rounded-[var(--radius-md)] bg-surface p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex min-w-0 flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={info.tone}>{info.label}</Badge>
                <Badge tone="neutral" icon={isHotel ? <BedDouble className="size-3" aria-hidden /> : <MapPin className="size-3" aria-hidden />}>
                  {isHotel ? 'Otel' : 'Tur'}
                </Badge>
                <span className="text-[12px] text-body">№ {order.reference}</span>
              </div>
              <h3 className="font-sans text-[17px] font-semibold text-ink">
                {isHotel && order.hotelSlug ? (
                  <span>{order.hotelTitle}</span>
                ) : (
                  <Link to={`/turlar/${order.tourSlug}`} className="underline-offset-2 hov:underline">{order.tourTitle}</Link>
                )}
              </h3>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-body">
                {isHotel ? (
                  <>
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden />{formatDate(order.checkIn?.slice(0, 10) ?? '')} – {formatDate(order.checkOut?.slice(0, 10) ?? '')}</span>
                    <span className="inline-flex items-center gap-1.5"><BedDouble className="size-3.5" aria-hidden />{order.nights} gecə · {order.roomType}</span>
                    <span className="inline-flex items-center gap-1.5"><Users className="size-3.5" aria-hidden />{order.guests} qonaq</span>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden />{formatDate(order.date?.slice(0, 10) ?? '')}</span>
                    <span className="inline-flex items-center gap-1.5"><Users className="size-3.5" aria-hidden />{order.adults} böyük{order.children ? `, ${order.children} uşaq` : ''}</span>
                  </>
                )}
                {order.createdAt && <span>Sifariş tarixi: {formatDate(order.createdAt.slice(0, 10))}</span>}
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
              <p className="text-right"><span className="block text-[12px] text-body">Ümumi məbləğ</span><span className="font-sans text-[18px] font-semibold text-ink">{money(order.total)}</span></p>
              {order.status === 'pending' || order.status === 'confirmed' ? (
                <Button variant="ghost" size="sm" loading={busy === order.id} onClick={() => cancel(order)}>Ləğv et</Button>
              ) : null}
            </div>
          </article>
        )
      })}
    </div>
  )
}
