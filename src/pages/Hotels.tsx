import { Building2, Star } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { Chip } from '../components/Badge'
import { HotelCard } from '../components/HotelCard'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Eyebrow } from '../components/SectionHeading'
import { Select } from '../components/Field'
import { HOTEL_TYPES } from '../content/hotels'
import { useContent } from '../lib/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Hotels() {
  useDocumentTitle('Otellər')
  const { hotels, destinations } = useContent()
  const [params, setParams] = useSearchParams()
  const city = params.get('seher') ?? ''
  const type = params.get('nov') ?? ''
  const sort = params.get('sort') ?? 'rating'

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const list = useMemo(() => {
    const out = hotels.filter((h) => (!city || h.destination === city) && (!type || h.type === type))
    return [...out].sort((a, b) => (sort === 'price-asc' ? a.price - b.price : sort === 'price-desc' ? b.price - a.price : b.rating - a.rating))
  }, [hotels, city, type, sort])

  return (
    <>
      <PageHero
        photo="hotelBaki"
        eyebrow="Otellər"
        title="Qalacağınız yer də səyahətin bir hissəsidir"
        lead="Dağ kurortları, şəhər otelləri və ailə qonaq evləri — hamısı yerində yoxlanılıb, şəffaf qiymətlərlə."
        crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Otellər' }]}
      />
      <section className="mx-auto mt-12 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-labelledby="hotel-filters">
        <h2 id="hotel-filters" className="sr-only">Otelləri filtrlə</h2>
        <div className="flex flex-col gap-5 rounded-[var(--radius-md)] bg-surface p-5 shadow-card sm:p-6">
          <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
            <div>
              <label htmlFor="hotel-city" className="mb-1.5 block text-[12px] font-medium text-body">Şəhər / bölgə</label>
              <Select id="hotel-city" value={city} onChange={(e) => set('seher', e.target.value)}>
                <option value="">Bütün bölgələr</option>
                {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
              </Select>
            </div>
            <div>
              <label htmlFor="hotel-sort" className="mb-1.5 block text-[12px] font-medium text-body">Sıralama</label>
              <Select id="hotel-sort" value={sort} onChange={(e) => set('sort', e.target.value === 'rating' ? '' : e.target.value)}>
                <option value="rating">Ən yüksək reytinq</option>
                <option value="price-asc">Əvvəl ucuz</option>
                <option value="price-desc">Əvvəl baha</option>
              </Select>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Otel növü">
            <Building2 className="mr-1 size-4 text-body" aria-hidden />
            <Chip active={!type} onClick={() => set('nov', '')}>Hamısı</Chip>
            {HOTEL_TYPES.map((t) => (
              <Chip key={t} active={type === t} onClick={() => set('nov', type === t ? '' : t)}>{t}</Chip>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <Eyebrow>Seçilmiş otellər</Eyebrow>
            <p className="mt-1 text-[14px] text-body"><span className="font-semibold text-ink">{list.length}</span> otel · qiymətlər gecəlik, səhər yeməyi ilə</p>
          </div>
          <p className="inline-flex items-center gap-1.5 text-[13px] text-body"><Star className="size-4 fill-sun text-sun" aria-hidden />Reytinq 10 bal sistemi ilə</p>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((h, i) => (
            <Reveal key={h.slug} delay={(i % 3) * 0.05}>
              <HotelCard hotel={h} className="h-full" />
            </Reveal>
          ))}
        </div>
        {list.length === 0 && (
          <p className="mt-10 rounded-[var(--radius-md)] border border-dashed border-line-strong bg-surface/60 px-6 py-14 text-center text-[15px] text-body">
            Bu filtrlə otel tapılmadı. Başqa bölgə və ya otel növü seçin.
          </p>
        )}
      </section>
      <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid gap-6 rounded-[var(--radius-md)] bg-peach p-8 sm:grid-cols-3 sm:p-10">
          <div><p className="display text-[1.6rem] text-ink">Yerində yoxlanılır</p><p className="mt-2 text-[14px] leading-relaxed text-ink/80">Hər oteli komandamız şəxsən ziyarət edir: təmizlik, yemək və xidmət.</p></div>
          <div><p className="display text-[1.6rem] text-ink">Ən yaxşı qiymət</p><p className="mt-2 text-[14px] leading-relaxed text-ink/80">Otellərlə birbaşa işləyirik, ona görə vasitəçi haqqı yoxdur.</p></div>
          <div><p className="display text-[1.6rem] text-ink">Çevik ləğv</p><p className="mt-2 text-[14px] leading-relaxed text-ink/80">Girişdən 48 saat əvvələ qədər ödənişsiz ləğv imkanı.</p></div>
        </Reveal>
      </section>
    </>
  )
}
