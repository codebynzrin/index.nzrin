import { Compass } from 'lucide-react'

import { DestinationCard } from '../components/DestinationCard'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Eyebrow } from '../components/SectionHeading'
import { useContent } from '../lib/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Destinations() {
  useDocumentTitle('Azərbaycanın gəzməli yerləri')
  const { destinations, tours } = useContent()
  return (
    <>
      <PageHero
        photo="qebele"
        eyebrow="Gəzməli yerlər"
        title="Doqquz məkan, doqquz fərqli hekayə"
        lead="Qafqazın qarlı zirvələrindən Xəzərin subtropik sahillərinə — Azərbaycanı bölgə-bölgə kəşf edin."
        crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Məkanlar' }]}
        position="center 45%"
      />
      <section className="mx-auto mt-16 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-label="Bütün məkanlar">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Bölgələr</Eyebrow>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-body">Hər məkan üçün ayrıca səhifədə foto, təsvir, yerləşmə və həmin bölgəyə gedən turlar var.</p>
          </div>
          <p className="inline-flex items-center gap-2 text-[13px] text-body"><Compass className="size-4" aria-hidden />9 məkan · 64 marşrut</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 3) * 0.06}>
              <DestinationCard d={d} tours={tours.filter((t) => t.destinations.includes(d.slug)).length} className="min-h-[420px]" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
