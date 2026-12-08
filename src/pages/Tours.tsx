import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { Chip } from '../components/Badge'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { Input, Select } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { TourCard } from '../components/TourCard'
import { TOUR_CATEGORIES, type Tour } from '../content/tours'
import { useContent } from '../lib/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const SORTS = [
  { value: 'recommended', label: 'Tövsiyə olunan' },
  { value: 'price-asc', label: 'Qiymət: əvvəl ucuz' },
  { value: 'price-desc', label: 'Qiymət: əvvəl baha' },
  { value: 'rating', label: 'Ən yüksək reytinq' },
  { value: 'days', label: 'Ən qısa tur' },
]

export function Tours() {
  useDocumentTitle('Turlar')
  const { tours, destinations } = useContent()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const type = params.get('type') ?? ''
  const dest = params.get('destination') ?? ''
  const sort = params.get('sort') ?? 'recommended'

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const clear = () => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true })
  const filtered = !!(q || type || dest)

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const out = tours.filter((t) => {
      if (needle && !`${t.title} ${t.summary} ${t.route}`.toLowerCase().includes(needle)) return false
      if (type && t.category !== type) return false
      if (dest && !t.destinations.includes(dest)) return false
      return true
    })
    const by: Record<string, (a: Tour, b: Tour) => number> = {
      recommended: () => 0,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      days: (a, b) => a.days - b.days,
    }
    return [...out].sort(by[sort] ?? by.recommended)
  }, [tours, q, type, dest, sort])

  return (
    <>
      <PageHero
        photo="qusar"
        eyebrow="Turlar"
        title="Səyahətinizi seçin"
        lead="Günlük qaçışlar, həftəsonu kəşfləri və çoxgünlük marşrutlar — hamısı kiçik qruplarla və yerli bələdçilərlə."
        crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Turlar' }]}
      />
      <section className="mx-auto mt-12 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-labelledby="tour-filters">
        <h2 id="tour-filters" className="sr-only">Turları filtrlə</h2>
        <div className="flex flex-col gap-5 rounded-[var(--radius-md)] bg-surface p-5 shadow-card sm:p-6">
          <div className="grid gap-3 md:grid-cols-[1.6fr_1fr_1fr]">
            <div className="relative">
              <label htmlFor="tour-q" className="sr-only">Tur axtar</label>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-body" aria-hidden />
              <Input id="tour-q" type="search" placeholder="Şəki, Şahdağ, çay plantasiyası…" value={q} onChange={(e) => set('q', e.target.value)} className="pl-11" />
            </div>
            <div>
              <label htmlFor="tour-dest" className="sr-only">Məkan</label>
              <Select id="tour-dest" value={dest} onChange={(e) => set('destination', e.target.value)}>
                <option value="">Bütün məkanlar</option>
                {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
              </Select>
            </div>
            <div>
              <label htmlFor="tour-sort" className="sr-only">Sıralama</label>
              <Select id="tour-sort" value={sort} onChange={(e) => set('sort', e.target.value === 'recommended' ? '' : e.target.value)}>
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </Select>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Tur növü">
            <SlidersHorizontal className="mr-1 size-4 text-body" aria-hidden />
            <Chip active={!type} onClick={() => set('type', '')}>Hamısı</Chip>
            {TOUR_CATEGORIES.map((c) => (
              <Chip key={c} active={type === c} onClick={() => set('type', type === c ? '' : c)}>{c}</Chip>
            ))}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-[14px] text-body" aria-live="polite">
            <span className="font-semibold text-ink">{list.length}</span> tur
            {filtered && ' filtrinizə uyğun gəlir'}
          </p>
          {filtered && (
            <Button variant="ghost" size="sm" onClick={clear} icon={<X className="size-4" aria-hidden />}>Filtri təmizlə</Button>
          )}
        </div>
        {list.length ? (
          <div className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {list.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 0.05}>
                <TourCard tour={t} priority={i < 3} />
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState
            className="mt-6"
            icon={<Search className="size-6" aria-hidden />}
            title="Bu filtrlə tur tapılmadı"
            body="Başqa məkan və ya tur növü seçin, ya da tarixlərinizə uyğun fərdi marşrut istəyin."
            action={<Button variant="outline" onClick={clear}>Filtri təmizlə</Button>}
          />
        )}
      </section>
    </>
  )
}
