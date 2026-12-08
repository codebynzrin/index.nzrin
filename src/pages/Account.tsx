import { Bell, CalendarDays, CheckCheck, Heart, LogOut, ShieldCheck, UserRound } from 'lucide-react'
import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { DestinationCard } from '../components/DestinationCard'
import { EmptyState } from '../components/EmptyState'
import { Field, FormMessage, Input } from '../components/Field'
import { HotelCard } from '../components/HotelCard'
import { OrdersList } from '../components/OrdersList'
import { PageHero } from '../components/PageHero'
import { apiGet, apiPatch } from '../lib/api'
import { useAuth } from '../lib/auth'
import { useContent } from '../lib/content'
import { formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Tab = 'profile' | 'orders' | 'favorites' | 'notifications'
type Notification = { id: string; title: string; body: string; read: boolean; createdAt: string }

const TABS: { key: Tab; label: string; icon: typeof UserRound }[] = [
  { key: 'profile', label: 'Şəxsi məlumatlar', icon: UserRound },
  { key: 'orders', label: 'Sifarişlərim', icon: CalendarDays },
  { key: 'favorites', label: 'Sevimlilər', icon: Heart },
  { key: 'notifications', label: 'Bildirişlər', icon: Bell },
]

export function Account({ initialTab = 'profile' }: { initialTab?: Tab }) {
  useDocumentTitle('Hesabım')
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const { user, ready, refresh, signOut } = useAuth()
  const { destinations, hotels, tours } = useContent()

  const rawTab = params.get('tab')
  const tab: Tab = TABS.some((item) => item.key === rawTab) ? (rawTab as Tab) : initialTab

  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({})
  const [profileError, setProfileError] = useState('')
  const [profileSaved, setProfileSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unread, setUnread] = useState(0)
  const [notificationsError, setNotificationsError] = useState('')

  useEffect(() => {
    if (ready && !user) navigate(`/giris?next=${encodeURIComponent('/hesab')}`, { replace: true })
  }, [ready, user, navigate])

  useEffect(() => {
    if (user) setForm({ name: user.name, email: user.email, phone: user.phone })
  }, [user])

  const loadNotifications = useCallback(async () => {
    try {
      const res = await apiGet<{ notifications: Notification[]; unread: number }>('/api/account/notifications')
      setNotifications(res.notifications)
      setUnread(res.unread)
      setNotificationsError('')
    } catch (err) {
      setNotificationsError(err instanceof Error ? err.message : 'Bildirişlər yüklənmədi.')
    }
  }, [])

  useEffect(() => {
    if (user) void loadNotifications()
  }, [user, loadNotifications])

  async function saveProfile(e: FormEvent) {
    e.preventDefault()
    setSaving(true)
    setProfileError('')
    setProfileErrors({})
    setProfileSaved(false)
    try {
      await apiPatch('/api/auth/me', form)
      await refresh()
      setProfileSaved(true)
    } catch (error) {
      const apiError = error as { message?: string; fieldErrors?: Record<string, string> }
      setProfileError(apiError.message ?? 'Profil yenilənmədi.')
      if (apiError.fieldErrors) setProfileErrors(apiError.fieldErrors)
    } finally {
      setSaving(false)
    }
  }

  async function markAll() {
    try {
      await apiPatch('/api/account/notifications/read-all')
      setNotifications((list) => list.map((item) => ({ ...item, read: true })))
      setUnread(0)
    } catch {
      setNotificationsError('Bildirişlər yenilənmədi.')
    }
  }

  async function markOne(notification: Notification) {
    if (notification.read) return
    try {
      await apiPatch(`/api/account/notifications/${notification.id}/read`)
      setNotifications((list) => list.map((item) => (item.id === notification.id ? { ...item, read: true } : item)))
      setUnread((count) => Math.max(0, count - 1))
    } catch {
      setNotificationsError('Bildiriş yenilənmədi.')
    }
  }

  if (!ready || !user) {
    return <div className="mx-auto mt-32 max-w-xl px-5"><div className="skeleton h-40 rounded-[var(--radius-md)]" /></div>
  }

  const favoriteDestinations = destinations.filter((d) => user.favorites.some((f) => f.type === 'destination' && f.slug === d.slug))
  const favoriteHotels = hotels.filter((h) => user.favorites.some((f) => f.type === 'hotel' && f.slug === h.slug))
  const favoriteCount = favoriteDestinations.length + favoriteHotels.length

  const setTab = (key: Tab) => {
    const next = new URLSearchParams(params)
    next.set('tab', key)
    setParams(next, { replace: true, preventScrollReset: true })
    setProfileSaved(false)
  }

  return (
    <>
      <PageHero
        photo="qebele"
        size="sm"
        eyebrow="Hesabım"
        title={`Salam, ${user.name.split(' ')[0]}`}
        lead="Profilinizi, sifarişlərinizi, sevimlilərinizi və bildirişlərinizi bir yerdən idarə edin."
        crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Hesabım' }]}
      />
      <div className="mx-auto mt-12 grid max-w-[1500px] gap-8 px-5 pb-20 sm:px-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-12">
        <aside className="flex flex-col gap-2">
          <div className="rounded-[var(--radius-md)] bg-surface p-5 shadow-card">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand"><UserRound className="size-5" aria-hidden /></span>
            <p className="mt-3 font-sans text-[16px] font-semibold text-ink">{user.name}</p>
            <p className="text-[13px] text-body">{user.email}</p>
            <div className="mt-3 flex items-center gap-2">
              <Badge tone={user.role === 'admin' ? 'success' : 'neutral'}>{user.role === 'admin' ? 'Admin' : 'Müştəri'}</Badge>
              {user.createdAt && <span className="text-[11px] text-body">{formatDate(user.createdAt.slice(0, 10))}-dən</span>}
            </div>
          </div>
          <nav aria-label="Hesab bölmələri" className="flex flex-row flex-wrap gap-2 lg:flex-col">
            {TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                aria-pressed={tab === item.key}
                className={`inline-flex h-11 items-center justify-between gap-2 rounded-[var(--radius-sm)] px-4 text-[14px] font-medium transition-colors ${tab === item.key ? 'bg-ink text-white' : 'bg-surface text-ink shadow-card hov:bg-sand'}`}
              >
                <span className="inline-flex items-center gap-2"><item.icon className="size-4" aria-hidden />{item.label}</span>
                {item.key === 'notifications' && unread > 0 ? (
                  <span className="rounded-full bg-danger px-1.5 text-[11px] text-white">{unread}</span>
                ) : item.key === 'favorites' ? (
                  <span className={`rounded-full px-2 text-[11px] ${tab === 'favorites' ? 'bg-white/15' : 'bg-sand'}`}>{favoriteCount}</span>
                ) : null}
              </button>
            ))}
          </nav>
          <Button variant="outline" size="sm" onClick={() => { void signOut(); navigate('/') }} icon={<LogOut className="size-4" aria-hidden />}>Hesabdan çıx</Button>
          {user.role === 'admin' && <Button variant="ghost" size="sm" onClick={() => navigate('/admin')} icon={<ShieldCheck className="size-4" aria-hidden />}>Admin panel</Button>}
        </aside>

        <section aria-live="polite" className="min-w-0">
          {tab === 'profile' && (
            <div className="rounded-[var(--radius-md)] bg-surface p-6 shadow-card sm:p-8">
              <h2 className="font-sans text-[20px] font-semibold text-ink">Şəxsi məlumatlar</h2>
              <p className="mt-1 text-[14px] text-body">Rezervasiyalarda istifadə olunan əlaqə məlumatlarınız.</p>
              <form onSubmit={saveProfile} noValidate className="mt-6 flex max-w-xl flex-col gap-5">
                <Field label="Ad və soyad" error={profileErrors.name}>
                  <Input autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </Field>
                <Field label="E-mail" error={profileErrors.email}>
                  <Input type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </Field>
                <Field label="Telefon" error={profileErrors.phone}>
                  <Input type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </Field>
                {profileError && <FormMessage tone="error">{profileError}</FormMessage>}
                {profileSaved && <FormMessage tone="success">Profil məlumatları yeniləndi.</FormMessage>}
                <Button type="submit" loading={saving} className="self-start">Yadda saxla</Button>
              </form>
            </div>
          )}

          {tab === 'orders' && (
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="font-sans text-[20px] font-semibold text-ink">Sifarişlərim</h2>
                <p className="mt-1 text-[14px] text-body">Tur və otel rezervasiyalarınız, statusları və ləğv imkanı.</p>
              </div>
              <OrdersList />
            </div>
          )}

          {tab === 'favorites' && (
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="font-sans text-[20px] font-semibold text-ink">Sevimlilər</h2>
                <p className="mt-1 text-[14px] text-body">Bəyəndiyiniz məkan və otellər burada saxlanılır.</p>
              </div>
              {favoriteCount === 0 ? (
                <EmptyState
                  icon={<Heart className="size-6" aria-hidden />}
                  title="Sevimlilər boşdur"
                  body="Məkan və otel kartlarındakı ürək düyməsi ilə onları buraya əlavə edin."
                />
              ) : (
                <>
                  {favoriteDestinations.length > 0 && (
                    <div className="flex flex-col gap-4">
                      <h3 className="text-[15px] font-semibold text-ink">Məkanlar</h3>
                      <div className="grid gap-5 sm:grid-cols-2">
                        {favoriteDestinations.map((d) => (
                          <DestinationCard key={d.slug} d={d} tours={tours.filter((t) => t.destinations.includes(d.slug)).length} className="min-h-[320px]" />
                        ))}
                      </div>
                    </div>
                  )}
                  {favoriteHotels.length > 0 && (
                    <div className="flex flex-col gap-4">
                      <h3 className="text-[15px] font-semibold text-ink">Otellər</h3>
                      <div className="grid gap-5 sm:grid-cols-2">
                        {favoriteHotels.map((h) => <HotelCard key={h.slug} hotel={h} />)}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {tab === 'notifications' && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-sans text-[20px] font-semibold text-ink">Bildirişlər</h2>
                  <p className="mt-1 text-[14px] text-body">Rezervasiya və hesab yenilikləri.</p>
                </div>
                {unread > 0 && <Button variant="outline" size="sm" onClick={markAll} icon={<CheckCheck className="size-4" aria-hidden />}>Hamısını oxu</Button>}
              </div>
              {notificationsError && <p role="alert" className="rounded-[var(--radius-sm)] bg-danger-soft px-4 py-3 text-[14px] text-danger">{notificationsError}</p>}
              {notifications.length === 0 ? (
                <EmptyState icon={<Bell className="size-6" aria-hidden />} title="Bildiriş yoxdur" body="Rezervasiya etdikdə və status dəyişdikdə burada görünəcək." />
              ) : (
                <ul className="flex flex-col gap-2">
                  {notifications.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => markOne(item)}
                        className={`flex w-full items-start gap-3 rounded-[var(--radius-sm)] border p-4 text-left transition-colors ${item.read ? 'border-line bg-surface' : 'border-brand/30 bg-brand-soft/40'}`}
                      >
                        <span className={`mt-1 size-2 shrink-0 rounded-full ${item.read ? 'bg-line-strong' : 'bg-brand'}`} aria-hidden />
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-[14px] font-semibold text-ink">{item.title}</span>
                            <span className="text-[11px] text-body">{formatDate(item.createdAt.slice(0, 10))}</span>
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-relaxed text-body">{item.body}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
