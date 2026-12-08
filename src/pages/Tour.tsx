import { Check, Clock, Gauge, MapPin, MessageCircle, Minus, Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { Accordion } from '../components/Accordion'
import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { ReviewCard } from '../components/ReviewCard'
import { SectionHeading } from '../components/SectionHeading'
import { Stars } from '../components/Stars'
import { TourCard } from '../components/TourCard'
import { BookingDialog } from '../components/BookingDialog'
import { ReviewForm } from '../components/ReviewForm'
import { useContent } from '../lib/content'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { IMAGE_ALT, type PhotoKey } from '../lib/images'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

function Gallery({ photos }: { photos: PhotoKey[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.slice(0, 3).map((p, i) => (
          <button key={p} type="button" onClick={() => setOpen(i)} className={cx('group overflow-hidden rounded-[var(--radius-sm)]', i === 0 && 'col-span-2 sm:col-span-1')} aria-label={`Foto: ${IMAGE_ALT[p]}`}>
            <Photo name={p} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hov:scale-105" />
          </button>
        ))}
      </div>
      <Modal open={open !== null} onClose={() => setOpen(null)} title={open !== null ? IMAGE_ALT[photos[open]] : ''}>
        {open !== null && (
          <div className="flex flex-col gap-4">
            <Photo name={photos[open]} alt="" className="w-full rounded-[var(--radius-sm)]" />
            <div className="flex justify-between">
              <Button variant="outline" size="sm" onClick={() => setOpen((open + photos.length - 1) % photos.length)}>Əvvəlki</Button>
              <span className="self-center text-[13px] text-body">{open + 1} / {photos.length}</span>
              <Button variant="outline" size="sm" onClick={() => setOpen((open + 1) % photos.length)}>Növbəti</Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

export function TourPage() {
  const { slug } = useParams()
  const { tours, reviews: allReviews, destinations } = useContent()
  const tour = tours.find((t) => t.slug === slug)
  const [bookingOpen, setBookingOpen] = useState(false)
  useDocumentTitle(tour?.title ?? 'Tur tapılmadı')
  if (!tour) return <NotFound />

  const reviews = allReviews.filter((r) => r.tourSlug === tour.slug)
  const related = tours.filter((t) => t.slug !== tour.slug && t.destinations.some((d) => tour.destinations.includes(d))).slice(0, 3)

  return (
    <>
      <PageHero photo={tour.photo} eyebrow={tour.category} title={tour.title} lead={tour.summary} crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Turlar', to: '/turlar' }, { label: tour.title }]}>
        <div className="mt-2 flex flex-wrap gap-2">
          {tour.badge && <Badge tone="peach">{tour.badge}</Badge>}
          <Badge tone="glass" icon={<Clock className="size-3.5" aria-hidden />}>{tour.days} gün</Badge>
          <Badge tone="glass" icon={<Users className="size-3.5" aria-hidden />}>Maks. {tour.groupMax} nəfər</Badge>
          <Badge tone="glass" icon={<Gauge className="size-3.5" aria-hidden />}>{tour.pace} temp</Badge>
          <Badge tone="glass"><Stars value={tour.rating} size={12} /> {tour.rating.toFixed(1)} · {tour.reviews} rəy</Badge>
        </div>
      </PageHero>

      <div className="mx-auto mt-14 grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16 lg:px-12">
        <div className="flex min-w-0 flex-col gap-16">
          <section aria-labelledby="t-over" className="flex flex-col gap-6">
            <SectionHeading eyebrow="Ümumi məlumat" title={<span id="t-over">Marşrut</span>} size="md" />
            <p className="flex items-center gap-2 text-[15px] text-ink"><MapPin className="size-4 text-brand" aria-hidden />{tour.route}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {tour.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-[var(--radius-sm)] bg-surface p-4 text-[14px] text-ink shadow-card">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-peach"><Check className="size-3" aria-hidden /></span>
                  {h}
                </li>
              ))}
            </ul>
            <Gallery photos={tour.gallery} />
          </section>

          <section aria-labelledby="t-days" className="flex flex-col gap-6">
            <SectionHeading eyebrow="Gün-gün" title={<span id="t-days">Proqram</span>} size="md" />
            <Accordion items={tour.itinerary.map((d, i) => ({ meta: `${i + 1}-ci gün`, title: d.title, body: d.body }))} />
          </section>

          <section aria-labelledby="t-inc" className="grid gap-6 sm:grid-cols-2">
            <h2 id="t-inc" className="sr-only">Qiymətə nələr daxildir</h2>
            <div className="rounded-[var(--radius-md)] bg-surface p-6 shadow-card">
              <h3 className="font-sans text-[17px] font-semibold">Daxildir</h3>
              <ul className="mt-4 flex flex-col gap-3 text-[14px] text-ink">
                {tour.included.map((x) => <li key={x} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />{x}</li>)}
              </ul>
            </div>
            <div className="rounded-[var(--radius-md)] bg-sand/70 p-6">
              <h3 className="font-sans text-[17px] font-semibold">Daxil deyil</h3>
              <ul className="mt-4 flex flex-col gap-3 text-[14px] text-ink">
                {tour.excluded.map((x) => <li key={x} className="flex gap-3"><Minus className="mt-0.5 size-4 shrink-0 text-body" aria-hidden />{x}</li>)}
              </ul>
            </div>
          </section>

          <section aria-labelledby="t-rev" className="flex flex-col gap-6">
            <SectionHeading eyebrow="Rəylər" title={<span id="t-rev">Səyahətçilər nə deyir</span>} size="md" />
            {reviews.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2">
                {reviews.map((r) => <ReviewCard key={r.id} review={r} showTour={false} />)}
              </div>
            ) : (
              <p className="text-[14px] text-body">Bu tur üçün hələ rəy yoxdur. İlk rəyi siz yazın.</p>
            )}
            <ReviewForm tourSlug={tour.slug} />
          </section>
        </div>

        <aside aria-label="Rezervasiya" className="lg:sticky lg:top-6 lg:self-start">
          <div className="flex flex-col gap-5 rounded-[var(--radius-md)] bg-surface p-6 shadow-lift">
            <div>
              <p className="text-[13px] text-body">Nəfər başına</p>
              <p className="display text-[2.4rem] text-ink">{money(tour.price)}</p>
              <p className="text-[13px] text-body">Qiymət qrup ölçüsündən asılı olaraq dəyişir</p>
            </div>
            <dl className="grid grid-cols-2 gap-3 rounded-[var(--radius-sm)] bg-paper p-4 text-[13px]">
              <div><dt className="text-body">Müddət</dt><dd className="font-semibold text-ink">{tour.days} gün</dd></div>
              <div><dt className="text-body">Qrup</dt><dd className="font-semibold text-ink">Maks. {tour.groupMax}</dd></div>
              <div><dt className="text-body">Temp</dt><dd className="font-semibold text-ink">{tour.pace}</dd></div>
              <div><dt className="text-body">Növ</dt><dd className="font-semibold text-ink">{tour.category}</dd></div>
            </dl>
            <Button onClick={() => setBookingOpen(true)} size="lg" className="w-full">Rezervasiya et</Button>
            <ButtonLink to="/elaqe?nov=fərdi" variant="ghost" icon={<MessageCircle className="size-4" aria-hidden />}>Fərdi təklif istə</ButtonLink>
            <p className="text-center text-[12px] text-body">Onlayn ödəniş yoxdur. Komandamız 24 saat ərzində təsdiq edir.</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {tour.destinations.map((d) => {
              const dest = destinations.find((x) => x.slug === d)
              if (!dest) return null
              return <Link key={d} to={`/mekanlar/${d}`} className="inline-flex h-10 items-center rounded-full bg-sand px-4 text-[13px] font-medium text-ink hov:bg-peach">{dest.name}</Link>
            })}
          </div>
        </aside>
      </div>

      <BookingDialog tour={tour} open={bookingOpen} onClose={() => setBookingOpen(false)} />

      {related.length > 0 && (
        <section className="mx-auto mt-28 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-labelledby="t-rel">
          <SectionHeading eyebrow="Bunlar da maraqlı ola bilər" title={<span id="t-rel">Bənzər turlar</span>} size="md" />
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => <Reveal key={t.slug}><TourCard tour={t} /></Reveal>)}
          </div>
        </section>
      )}
    </>
  )
}
