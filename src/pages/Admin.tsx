import { Pencil, Plus, RefreshCw, ShieldAlert, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'

import { AdminForm, type AdminKind } from '../components/AdminForm'
import { Badge, type BadgeTone } from '../components/Badge'
import { Button } from '../components/Button'
import { PageHero } from '../components/PageHero'
import type { Destination } from '../content/destinations'
import type { Hotel } from '../content/hotels'
import type { Tour } from '../content/tours'
import { apiDelete, apiGet, apiPatch } from '../lib/api'
import { useAuth } from '../lib/auth'
import { useContent } from '../lib/content'
import { formatDate, money } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Tab = 'tours' | 'hotels' | 'destinations' | 'bookings' | 'customers' | 'reviews'
type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'
type AdminBooking = {
  id: string
  reference: string
  kind: 'tour' | 'hotel'
  tourTitle?: string
  hotelTitle?: string
  date?: string
  checkIn?: string
  checkOut?: string
  nights?: number
  guests?: number
  roomType?: string
  name: string
  email: string
  adults: number
  children: number
  total: number
  status: BookingStatus
}
type AdminCustomer = { id: string; name: string; email: string; phone: string; bookings: number; createdAt: string }
type AdminReview = {
  id: string
  tourSlug: string
  name: string
  from: string
  rating: number
  title: string
  body: string
  date: string
  createdAt?: string
}
type Editable = { kind: AdminKind; item?: Tour | Hotel | Destination }

const RESOURCE: Record<AdminKind, string> = { tour: 'tours', hotel: 'hotels', destination: 'destinations' }
const STATUS: Record<BookingStatus, { label: string; tone: BadgeTone }> = {
  pending: { label: 'Gözləmədə', tone: 'peach' },
  confirmed: { label: 'Təsdiqləndi', tone: 'success' },
  cancelled: { label: 'Ləğv edildi', tone: 'danger' },
  completed: { label: 'Tamamlandı', tone: 'neutral' },
}

export function Admin() {
  useDocumentTitle('Admin panel')
  const navigate = useNavigate()
  const { user, ready } = useAuth()
  const { tours, hotels, destinations, status: contentStatus, error: contentError, reload } = useContent()
  const [tab, setTab] = useState<Tab>('tours')
  const [editing, setEditing] = useState<Editable | null>(null)
  const [bookings, setBookings] = useState<AdminBooking[]>([])
  const [customers, setCustomers] = useState<AdminCustomer[]>([])
  const [reviews, setReviews] = useState<AdminReview[]>([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')

  useEffect(() => {
    if (ready && !user) navigate('/giris?next=/admin', { replace: true })
  }, [ready, user, navigate])

  const loadBookings = useCallback(async () => {
    try {
      const res = await apiGet<{ bookings: AdminBooking[] }>('/api/admin/bookings')
      setBookings(res.bookings)
      setError('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rezervasiyalar yüklənmədi.')
    }
  }, [])

  const loadCustomers = useCallback(async () => {
    try {
      const res = await apiGet<{ customers: AdminCustomer[] }>('/api/admin/customers')
      setCustomers(res.customers)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Müştərilər yüklənmədi.')
    }
  }, [])

  const loadReviews = useCallback(async () => {
    try {
      const res = await apiGet<{ reviews: AdminReview[] }>('/api/admin/reviews')
      setReviews(res.reviews)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rəylər yüklənmədi.')
    }
  }, [])

  useEffect(() => {
    if (user?.role === 'admin') {
      void loadBookings()
      void loadCustomers()
      void loadReviews()
    }
  }, [user, loadBookings, loadCustomers, loadReviews])

  if (!ready || !user) {
    return <div className="mx-auto mt-32 max-w-xl px-5"><div className="skeleton h-40 rounded-[var(--radius-md)]" /></div>
  }

  if (user.role !== 'admin') {
    return (
      <section className="mx-auto flex min-h-[60svh] max-w-lg flex-col items-center justify-center gap-4 px-5 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-danger-soft text-danger"><ShieldAlert className="size-6" aria-hidden /></span>
        <h1 className="display text-[2.2rem] text-ink">İcazə yoxdur</h1>
        <p className="text-[14px] leading-relaxed text-body">Bu səhifə yalnız admin roluna malik istifadəçilər üçündür.</p>
        <Link to="/" className="inline-flex h-11 items-center rounded-full bg-brand px-6 text-[14px] font-medium text-white">Ana səhifə</Link>
      </section>
    )
  }

  async function remove(kind: AdminKind, slug: string, title: string) {
    if (!window.confirm(`“${title}” silinsin?`)) return
    setBusy(slug)
    try {
      await apiDelete(`/api/admin/${RESOURCE[kind]}/${slug}`)
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Silinmədi.')
    } finally {
      setBusy('')
    }
  }

  async function removeReview(review: AdminReview) {
    if (!window.confirm(`“${review.title}” rəyi silinsin?`)) return
    setBusy(review.id)
    try {
      await apiDelete(`/api/admin/reviews/${review.id}`)
      setReviews((items) => items.filter((item) => item.id !== review.id))
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rəy silinmədi.')
    } finally {
      setBusy('')
    }
  }

  async function changeStatus(booking: AdminBooking, status: BookingStatus) {
    setBusy(booking.id)
    try {
      await apiPatch(`/api/admin/bookings/${booking.id}`, { status })
      setBookings((items) => items.map((item) => (item.id === booking.id ? { ...item, status } : item)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status yenilənmədi.')
    } finally {
      setBusy('')
    }
  }

  const counts: Record<Tab, number> = { tours: tours.length, hotels: hotels.length, destinations: destinations.length, bookings: bookings.length, customers: customers.length, reviews: reviews.length }
  const tabs: { key: Tab; label: string }[] = [
    { key: 'tours', label: 'Turlar' },
    { key: 'hotels', label: 'Otellər' },
    { key: 'destinations', label: 'Məkanlar' },
    { key: 'bookings', label: 'Sifarişlər' },
    { key: 'customers', label: 'Müştərilər' },
    { key: 'reviews', label: 'Rəylər' },
  ]

  return (
    <>
      <PageHero
        photo="baki"
        size="sm"
        eyebrow="Admin"
        title="İdarəetmə paneli"
        lead="Məkanları, turları, otelləri, müştəriləri və sifarişləri MongoDB məlumatları üzərindən idarə edin."
        crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Admin panel' }]}
      />
      <div className="mx-auto mt-12 grid max-w-[1600px] gap-8 px-5 sm:px-8 lg:grid-cols-[220px_1fr] lg:px-12">
        <aside className="flex flex-col gap-2">
          <div className="flex flex-row flex-wrap gap-2 lg:flex-col">
            {tabs.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                aria-pressed={tab === item.key}
                className={`inline-flex h-11 items-center justify-between gap-2 rounded-[var(--radius-sm)] px-4 text-[14px] font-medium transition-colors ${tab === item.key ? 'bg-ink text-white' : 'bg-surface text-ink shadow-card hov:bg-sand'}`}
              >
                {item.label}
                <span className={`rounded-full px-2 py-0.5 text-[11px] ${tab === item.key ? 'bg-white/15' : 'bg-sand'}`}>{counts[item.key]}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Button variant="outline" size="sm" onClick={() => { void reload(); void loadBookings(); void loadCustomers(); void loadReviews() }} icon={<RefreshCw className="size-4" aria-hidden />}>Yenilə</Button>
            <Link to="/" className="inline-flex h-10 items-center justify-center text-[13px] text-body underline-offset-4 hov:underline">Sayta qayıt</Link>
          </div>
        </aside>

        <section aria-live="polite" className="min-w-0">
          {error && <p role="alert" className="mb-4 rounded-[var(--radius-sm)] bg-danger-soft px-4 py-3 text-[14px] text-danger">{error}</p>}
          {contentStatus === 'error' && <p className="mb-4 rounded-[var(--radius-sm)] bg-danger-soft px-4 py-3 text-[14px] text-danger">{contentError} Demo məlumatlar göstərilir.</p>}

          {tab !== 'bookings' && tab !== 'customers' && tab !== 'reviews' && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14px] text-body">Bu bölmədəki qeydlər birbaşa MongoDB kolleksiyasındadır.</p>
              <Button size="sm" icon={<Plus className="size-4" aria-hidden />} onClick={() => setEditing({ kind: tab === 'tours' ? 'tour' : tab === 'hotels' ? 'hotel' : 'destination' })}>
                Yeni əlavə et
              </Button>
            </div>
          )}

          {tab === 'tours' && (
            <ul className="flex flex-col gap-3">
              {tours.map((tour) => (
                <li key={tour.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] bg-surface p-4 shadow-card">
                  <div className="min-w-0">
                    <p className="truncate font-sans text-[15px] font-semibold text-ink">{tour.title}</p>
                    <p className="text-[12px] text-body">{tour.category} · {tour.days} gün · {money(tour.price)} · /{tour.slug}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditing({ kind: 'tour', item: tour })} icon={<Pencil className="size-4" aria-hidden />}>Redaktə</Button>
                    <Button variant="ghost" size="sm" loading={busy === tour.slug} onClick={() => remove('tour', tour.slug, tour.title)} icon={<Trash2 className="size-4" aria-hidden />}>Sil</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {tab === 'hotels' && (
            <ul className="flex flex-col gap-3">
              {hotels.map((hotel) => (
                <li key={hotel.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] bg-surface p-4 shadow-card">
                  <div className="min-w-0">
                    <p className="truncate font-sans text-[15px] font-semibold text-ink">{hotel.name}</p>
                    <p className="text-[12px] text-body">{hotel.place} · {hotel.type} · {money(hotel.price)} / gecə · {hotel.rating}/10</p>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditing({ kind: 'hotel', item: hotel })} icon={<Pencil className="size-4" aria-hidden />}>Redaktə</Button>
                    <Button variant="ghost" size="sm" loading={busy === hotel.slug} onClick={() => remove('hotel', hotel.slug, hotel.name)} icon={<Trash2 className="size-4" aria-hidden />}>Sil</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {tab === 'destinations' && (
            <ul className="flex flex-col gap-3">
              {destinations.map((destination) => (
                <li key={destination.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] bg-surface p-4 shadow-card">
                  <div className="min-w-0">
                    <p className="truncate font-sans text-[15px] font-semibold text-ink">{destination.name}</p>
                    <p className="text-[12px] text-body">{destination.region} · {destination.bestTime} · /{destination.slug}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setEditing({ kind: 'destination', item: destination })} icon={<Pencil className="size-4" aria-hidden />}>Redaktə</Button>
                    <Button variant="ghost" size="sm" loading={busy === destination.slug} onClick={() => remove('destination', destination.slug, destination.name)} icon={<Trash2 className="size-4" aria-hidden />}>Sil</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {tab === 'customers' && (
            <div className="overflow-x-auto rounded-[var(--radius-md)] bg-surface shadow-card">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-line text-[12px] text-body">
                    <th className="px-4 py-3 font-medium">Müştəri</th>
                    <th className="px-4 py-3 font-medium">E-mail</th>
                    <th className="px-4 py-3 font-medium">Telefon</th>
                    <th className="px-4 py-3 font-medium">Qeydiyyat</th>
                    <th className="px-4 py-3 text-right font-medium">Sifariş</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-3 font-medium text-ink">{customer.name}</td>
                      <td className="px-4 py-3 text-body">{customer.email}</td>
                      <td className="px-4 py-3 text-body">{customer.phone}</td>
                      <td className="px-4 py-3 text-body">{formatDate(customer.createdAt.slice(0, 10))}</td>
                      <td className="px-4 py-3 text-right font-semibold text-ink">{customer.bookings}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {customers.length === 0 && <p className="px-5 py-10 text-center text-[14px] text-body">Hələ müştəri qeydiyyatı yoxdur.</p>}
            </div>
          )}

          {tab === 'reviews' && (
            <div className="flex flex-col gap-3">
              {reviews.length === 0 && <p className="rounded-[var(--radius-md)] border border-dashed border-line-strong bg-surface/60 px-5 py-10 text-center text-[14px] text-body">Hələ rəy yoxdur.</p>}
              {reviews.map((review) => {
                const tour = tours.find((item) => item.slug === review.tourSlug)
                return (
                  <article key={review.id} className="flex flex-wrap items-start justify-between gap-4 rounded-[var(--radius-md)] bg-surface p-4 shadow-card">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="peach">{'★'.repeat(review.rating)}</Badge>
                        <span className="text-[12px] text-body">{review.name} · {review.from} · {formatDate(review.date)}</span>
                      </div>
                      <p className="mt-1 font-sans text-[15px] font-semibold text-ink">{review.title}</p>
                      <p className="mt-1 line-clamp-3 text-[13px] leading-relaxed text-body">{review.body}</p>
                      <p className="mt-2 text-[12px] text-brand-2">{tour?.title ?? review.tourSlug}</p>
                    </div>
                    <Button variant="ghost" size="sm" loading={busy === review.id} onClick={() => removeReview(review)} icon={<Trash2 className="size-4" aria-hidden />}>Sil</Button>
                  </article>
                )
              })}
            </div>
          )}

          {tab === 'bookings' && (
            <div className="flex flex-col gap-3">
              {bookings.length === 0 && <p className="rounded-[var(--radius-md)] border border-dashed border-line-strong bg-surface/60 px-5 py-10 text-center text-[14px] text-body">Hələ rezervasiya yoxdur.</p>}
              {bookings.map((booking) => (
                <article key={booking.id} className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-md)] bg-surface p-4 shadow-card">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={STATUS[booking.status]?.tone ?? 'neutral'}>{STATUS[booking.status]?.label ?? booking.status}</Badge>
                      <Badge tone="neutral">{booking.kind === 'hotel' ? 'Otel' : 'Tur'}</Badge>
                      <span className="text-[12px] text-body">№ {booking.reference}</span>
                    </div>
                    <p className="mt-1 truncate font-sans text-[15px] font-semibold text-ink">{booking.kind === 'hotel' ? booking.hotelTitle : booking.tourTitle}</p>
                    <p className="text-[12px] text-body">
                      {booking.name} · {booking.email} · {booking.kind === 'hotel'
                        ? `${booking.nights} gecə · ${booking.guests} qonaq · ${booking.roomType}`
                        : `${formatDate(booking.date?.slice(0, 10) ?? '')} · ${booking.adults + booking.children} nəfər`} · {money(booking.total)}
                    </p>
                  </div>
                  <label className="flex items-center gap-2 text-[12px] text-body">
                    Status
                    <select
                      value={booking.status}
                      disabled={busy === booking.id}
                      onChange={(e) => changeStatus(booking, e.target.value as BookingStatus)}
                      className="h-10 rounded-[var(--radius-sm)] border border-line bg-paper px-3 text-[13px] text-ink focus:border-brand focus:outline-none"
                    >
                      {(['pending', 'confirmed', 'completed', 'cancelled'] as BookingStatus[]).map((s) => <option key={s} value={s}>{STATUS[s].label}</option>)}
                    </select>
                  </label>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {editing && (
        <AdminForm
          kind={editing.kind}
          item={editing.item}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            void reload()
            void loadBookings()
          }}
        />
      )}
    </>
  )
}
