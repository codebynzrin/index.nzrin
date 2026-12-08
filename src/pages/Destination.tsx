import { CalendarDays, ExternalLink, MapPin, Plane, Route } from 'lucide-react'
import { useParams } from 'react-router'

import { ButtonLink } from '../components/Button'
import { DestinationCard } from '../components/DestinationCard'
import { EmptyState } from '../components/EmptyState'
import { FeatureCard } from '../components/FeatureCard'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TourCard } from '../components/TourCard'
import { useContent } from '../lib/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function DestinationPage() {
  const { slug } = useParams()
  const { destinations, tours: allTours } = useContent()
  const d = destinations.find((x) => x.slug === slug)
  useDocumentTitle(d ? `${d.name} — Azərbaycan` : 'Məkan tapılmadı')
  if (!d) return <NotFound />
  const tours = allTours.filter((t) => t.destinations.includes(d.slug))
  const others = destinations.filter((x) => x.slug !== d.slug && x.region !== d.region).slice(0, 3)
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.coordinates)}`

  return (
    <>
      <PageHero
        photo={d.photo}
        eyebrow={d.region}
        title={d.name}
        lead={d.summary}
        crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Məkanlar', to: '/mekanlar' }, { label: d.name }]}
      />
      <section className="mx-auto mt-16 grid max-w-[1600px] gap-10 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:px-12" aria-labelledby="d-intro">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Kəşf et" title={<span id="d-intro">{`${d.name} haqqında`}</span>} size="md" />
          <p className="max-w-2xl text-[17px] leading-relaxed text-ink">{d.intro}</p>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex h-9 items-center gap-2 rounded-full bg-sand px-4 text-[13px] text-ink"><MapPin className="size-4 text-brand" aria-hidden />{d.region}</span>
            <span className="inline-flex h-9 items-center gap-2 rounded-full bg-sand px-4 text-[13px] text-ink"><CalendarDays className="size-4 text-brand" aria-hidden />{d.bestTime}</span>
          </div>
        </div>
        <div className="flex flex-col gap-3 self-end">
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-[var(--radius-sm)] bg-peach p-5">
            <span className="row-span-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink"><CalendarDays className="size-5" aria-hidden /></span>
            <span className="text-[12px] text-ink">Ən yaxşı vaxt</span>
            <span className="col-start-2 text-[15px] font-semibold text-ink">{d.bestTime}</span>
          </div>
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-[var(--radius-sm)] bg-peach p-5">
            <span className="row-span-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink"><Plane className="size-5" aria-hidden /></span>
            <span className="text-[12px] text-ink">Necə getməli</span>
            <span className="col-start-2 text-[15px] font-semibold text-ink">{d.gettingThere}</span>
          </div>
          <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 rounded-[var(--radius-sm)] bg-surface p-5 shadow-card">
            <span className="row-span-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand"><MapPin className="size-5" aria-hidden /></span>
            <span className="text-[12px] text-body">Yerləşmə</span>
            <span className="col-start-2 text-[15px] font-semibold text-ink">{d.location}</span>
            <a href={mapUrl} target="_blank" rel="noreferrer" className="col-start-2 mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand underline-offset-4 hov:underline">
              Xəritədə bax
              <ExternalLink className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-[1600px] gap-5 px-5 sm:px-8 md:grid-cols-3 lg:px-12" aria-label="Məkanın əsas yerləri">
        {d.highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.06}>
            <FeatureCard index={i + 1} title={h.title} body={h.body} className="h-full" />
          </Reveal>
        ))}
      </section>

      <section className="mx-auto mt-20 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-label="Qalereya">
        <div className="grid gap-4 sm:grid-cols-3">
          {[d.photo, ...destinations.filter((x) => x.slug !== d.slug).slice(0, 2).map((x) => x.photo)].map((p, i) => (
            <Reveal key={`${p}-${i}`} delay={i * 0.06} className={i === 0 ? 'sm:col-span-2' : ''}>
              <Photo name={p} alt="" loading="lazy" className={`w-full rounded-[var(--radius-md)] object-cover ${i === 0 ? 'aspect-[16/10]' : 'aspect-[16/10] sm:aspect-[4/3]'}`} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-labelledby="d-tours">
        <SectionHeading
          eyebrow="Tur təklifləri"
          title={<span id="d-tours">{`${d.name} üzrə turlar`}</span>}
          size="md"
          action={<ButtonLink to={`/turlar?destination=${d.slug}`} variant="outline" className="self-start md:self-auto">Bütün turlar</ButtonLink>}
        />
        {tours.length ? (
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((t) => <Reveal key={t.slug}><TourCard tour={t} /></Reveal>)}
          </div>
        ) : (
          <EmptyState
            className="mt-10"
            icon={<Route className="size-6" aria-hidden />}
            title="Hazırda planlı tur yoxdur"
            body="Bu bölgəyə fərdi marşrut təşkil edə bilərik."
            action={<ButtonLink to="/elaqe?nov=fərdi">Fərdi tur istə</ButtonLink>}
          />
        )}
      </section>

      <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-labelledby="d-more">
        <SectionHeading eyebrow="Kəşfə davam et" title={<span id="d-more">Digər məkanlar</span>} size="md" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {others.map((o) => <DestinationCard key={o.slug} d={o} tours={allTours.filter((t) => t.destinations.includes(o.slug)).length} />)}
        </div>
      </section>
    </>
  )
}
