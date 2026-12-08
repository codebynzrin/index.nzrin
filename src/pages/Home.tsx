import { ArrowRight, CalendarDays, Compass, MapPin, Mountain, Search, ShieldCheck } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import { ButtonLink } from '../components/Button'
import { DestinationCard } from '../components/DestinationCard'
import { HeroFrame } from '../components/HeroFrame'
import { HotelCard } from '../components/HotelCard'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { ReviewCard } from '../components/ReviewCard'
import { ScrollWords } from '../components/ScrollWords'
import { Eyebrow, SectionHeading } from '../components/SectionHeading'
import { Stat } from '../components/Stat'
import { Stars } from '../components/Stars'
import { TourCard } from '../components/TourCard'
import { HOME, RATING_SUMMARY } from '../content/site'
import { TOUR_CATEGORIES } from '../content/tours'
import { useContent } from '../lib/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const ease = [0.22, 1, 0.36, 1] as const

const CATEGORY_META = {
  Günlük: { icon: Compass, note: 'Bakıdan bir günlük qaçış' },
  Həftəsonu: { icon: CalendarDays, note: 'Şənbə-bazar kəşfi' },
  Çoxgünlük: { icon: Mountain, note: 'Dərin bölgə səyahəti' },
} as const

function SearchPanel() {
  const { destinations } = useContent()
  const navigate = useNavigate()
  const [place, setPlace] = useState('')
  const [type, setType] = useState('')
  const [date, setDate] = useState('')

  function submit(e: FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (place) params.set('destination', place)
    if (type) params.set('type', type)
    if (date) params.set('date', date)
    navigate(`/turlar${params.size ? `?${params}` : ''}`)
  }

  return (
    <form onSubmit={submit} className="w-full rounded-[var(--radius-md)] bg-surface p-4 shadow-lift sm:p-5">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-sans text-[15px] font-semibold text-ink">{HOME.hero.searchTitle}</p>
          <p className="text-[12px] text-body">{HOME.hero.searchNote}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[12px] font-medium text-brand-2">
          <ShieldCheck className="size-3.5" aria-hidden />
          Ödənişsiz ləğv
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_0.9fr_auto]">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="s-place" className="text-[11px] font-semibold tracking-wide text-body uppercase">Məkan</label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-brand" aria-hidden />
            <select id="s-place" value={place} onChange={(e) => setPlace(e.target.value)} className="h-12 w-full appearance-none rounded-[var(--radius-sm)] border border-line bg-paper pr-9 pl-10 text-[14px] text-ink focus:border-brand focus:outline-none">
              <option value="">Bütün məkanlar</option>
              {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
            </select>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="s-type" className="text-[11px] font-semibold tracking-wide text-body uppercase">Tur növü</label>
          <select id="s-type" value={type} onChange={(e) => setType(e.target.value)} className="h-12 w-full rounded-[var(--radius-sm)] border border-line bg-paper px-3.5 text-[14px] text-ink focus:border-brand focus:outline-none">
            <option value="">Fərq etməz</option>
            {TOUR_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="s-date" className="text-[11px] font-semibold tracking-wide text-body uppercase">Tarix</label>
          <input id="s-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-12 w-full rounded-[var(--radius-sm)] border border-line bg-paper px-3.5 text-[14px] text-ink focus:border-brand focus:outline-none" />
        </div>
        <div className="flex flex-col justify-end">
          <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-brand px-6 text-[14px] font-semibold text-white transition-colors hover:bg-brand-2">
            <Search className="size-4" aria-hidden />
            Tur tap
          </button>
        </div>
      </div>
    </form>
  )
}

function Hero() {
  return (
    <HeroFrame
      className="min-h-[min(780px,94svh)]"
      background={
        <>
          <Photo name="hero" alt="" className="size-full animate-drift object-cover object-center motion-reduce:animate-none" fetchPriority="high" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(9_22_18/0.55)_0%,rgb(9_22_18/0.12)_38%,rgb(9_22_18/0.78)_100%)]" />
        </>
      }
    >
      <div className="relative z-[1] flex flex-1 flex-col justify-end gap-7 px-5 pt-24 pb-6 sm:px-[5%] sm:pb-8 lg:pt-32">
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="eyebrow text-white/85">
            {HOME.hero.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.08, ease }}
            className="display mt-4 text-[clamp(3.2rem,1.7rem+6.2vw,7.4rem)] text-white"
          >
            {HOME.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease }}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/90 sm:text-[16px]"
          >
            {HOME.hero.line}
          </motion.p>
        </div>
        <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.36, ease }}>
          <SearchPanel />
        </motion.div>
      </div>
    </HeroFrame>
  )
}

function Stats() {
  return (
    <section className="mx-auto mt-10 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-label="Rəqəmlərlə YELP KAMP">
      <dl className="grid grid-cols-3 gap-4 border-y border-line py-7 sm:gap-8">
        {HOME.stats.map((s) => <Stat key={s.label} value={s.value} label={s.label} />)}
      </dl>
    </section>
  )
}

function Discover() {
  return (
    <section className="mx-auto mt-20 grid max-w-[1600px] items-center gap-10 px-5 sm:mt-28 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16 lg:px-12">
      <Reveal className="flex flex-col gap-6">
        <SectionHeading eyebrow={HOME.discover.eyebrow} title={HOME.discover.title} size="xl" />
        <p className="max-w-sm text-[15px] leading-relaxed text-body">{HOME.discover.body}</p>
        <Link to="/mekanlar" className="group inline-flex min-h-10 items-center gap-2 self-start text-[14px] font-semibold text-ink">
          <span className="border-b border-ink/40 pb-0.5 group-hov:border-ink">Məkanları kəşf et</span>
          <ArrowRight className="size-4 transition-transform group-hov:translate-x-1" aria-hidden />
        </Link>
      </Reveal>
      <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
        <div className="overflow-hidden rounded-[var(--radius-md)]">
          <Photo name="qebele" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-[1.2s] hover:scale-[1.03]" />
        </div>
        <div className="mt-8 flex flex-col gap-4">
          <div className="overflow-hidden rounded-[var(--radius-md)]">
            <Photo name="about" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] hover:scale-[1.03]" />
          </div>
          <div className="rounded-[var(--radius-md)] bg-peach p-5">
            <p className="display text-[2rem] text-ink">7</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/80">iqlim zonası, 9 bölgə və bir ölkə — hamısı bir səyahətdə.</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function Places() {
  const { destinations, tours } = useContent()
  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:mt-32 sm:px-8 lg:px-12">
      <Reveal>
        <SectionHeading eyebrow={HOME.places.eyebrow} title={HOME.places.title} action={<ButtonLink to="/mekanlar" variant="outline" className="self-start md:self-auto">{HOME.places.cta}</ButtonLink>} />
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.slice(0, 6).map((d, i) => (
          <Reveal key={d.slug} delay={(i % 3) * 0.07} className={i === 0 ? 'sm:col-span-2' : ''}>
            <DestinationCard d={d} tours={tours.filter((t) => t.destinations.includes(d.slug)).length} className="h-full min-h-[400px]" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function TourTypes() {
  const { tours } = useContent()
  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:mt-32 sm:px-8 lg:px-12">
      <Reveal>
        <SectionHeading eyebrow="Necə səyahət edirsiniz?" title="Sizə uyğun tur növü" lead="Bir günlük qaçışdan bir həftəlik kəşfə qədər — üç fərqli temp, eyni qayğı." />
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {TOUR_CATEGORIES.map((c, i) => {
          const meta = CATEGORY_META[c]
          const list = tours.filter((t) => t.category === c)
          const from = list.length ? `${Math.min(...list.map((t) => t.price))} ₼-dan` : 'Tezliklə əlavə olunur'
          return (
            <Reveal key={c} delay={i * 0.06}>
              <Link to={`/turlar?type=${c}`} className="group flex h-full flex-col justify-between gap-8 rounded-[var(--radius-md)] bg-surface p-7 shadow-card transition-[transform,box-shadow] duration-[var(--duration-base)] hov:-translate-y-1 hov:shadow-lift">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <meta.icon className="size-5" aria-hidden />
                  </span>
                  <span className="rounded-full bg-sand px-3 py-1 text-[12px] font-medium text-ink">{list.length} tur</span>
                </div>
                <div>
                  <h3 className="display text-[2rem] text-ink">{c}</h3>
                  <p className="mt-2 text-[14px] text-body">{meta.note}</p>
                  <p className="mt-4 flex items-center justify-between text-[13px] text-body">
                    <span>{from}</span>
                    <ArrowRight className="size-4 text-ink transition-transform group-hov:translate-x-1" aria-hidden />
                  </p>
                </div>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Featured() {
  const { tours } = useContent()
  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:mt-32 sm:px-8 lg:px-12">
      <Reveal>
        <SectionHeading eyebrow={HOME.featured.eyebrow} title={HOME.featured.title} action={<ButtonLink to="/turlar" variant="outline" className="self-start md:self-auto">{HOME.featured.cta}</ButtonLink>} />
      </Reveal>
      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {tours.filter((t) => t.featured).slice(0, 3).map((t, i) => (
          <Reveal key={t.slug} delay={i * 0.08}>
            <TourCard tour={t} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Hotels() {
  const { hotels } = useContent()
  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:mt-32 sm:px-8 lg:px-12">
      <Reveal>
        <SectionHeading eyebrow={HOME.hotels.eyebrow} title={HOME.hotels.title} lead={HOME.hotels.lead} action={<ButtonLink to="/oteller" variant="outline" className="self-start md:self-auto">{HOME.hotels.cta}</ButtonLink>} />
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {hotels.slice(0, 3).map((h, i) => (
          <Reveal key={h.slug} delay={i * 0.07}>
            <HotelCard hotel={h} className="h-full" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function AboutTeaser() {
  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:mt-32 sm:px-8 lg:px-12">
      <Reveal className="grid items-stretch gap-0 overflow-hidden rounded-[var(--radius-md)] bg-slate text-white on-dark lg:grid-cols-2">
        <div className="flex flex-col justify-center gap-6 p-8 sm:p-12 lg:p-16">
          <Eyebrow light>{HOME.about.eyebrow}</Eyebrow>
          <h2 className="display text-[clamp(2.2rem,1.4rem+2.6vw,3.6rem)] text-white">{HOME.about.title}</h2>
          <p className="max-w-md text-[15px] leading-relaxed text-white/85">{HOME.about.body}</p>
          <div className="flex flex-wrap gap-x-10 gap-y-5">
            {[['22', 'Bələdçi'], ['9', 'Marşrut planlayıcısı'], ['10', 'İl təcrübə']].map(([v, l]) => (
              <div key={l}>
                <p className="display text-[2rem] text-white">{v}</p>
                <p className="text-[12px] text-white/75">{l}</p>
              </div>
            ))}
          </div>
          <ButtonLink to="/haqqimizda" variant="light" className="self-start">{HOME.about.cta}</ButtonLink>
        </div>
        <div className="relative min-h-[320px]">
          <Photo name="about" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </div>
      </Reveal>
    </section>
  )
}

function Reviews() {
  const { reviews } = useContent()
  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:mt-32 sm:px-8 lg:px-12">
      <Reveal>
        <SectionHeading
          eyebrow={HOME.reviews.eyebrow}
          title={HOME.reviews.title}
          lead={<span className="inline-flex items-center gap-2"><Stars value={RATING_SUMMARY.average} /> Son iki ilin təsdiqlənmiş rəyləri.</span>}
        />
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {reviews.slice(0, 3).map((r, i) => (
          <Reveal key={r.id} delay={i * 0.08}>
            <ReviewCard review={r} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:mt-32 sm:px-8 lg:px-12">
      <Reveal className="relative isolate overflow-hidden rounded-[var(--radius-md)] bg-brand px-6 py-14 text-center text-white on-dark sm:px-12 sm:py-20">
        <div className="absolute inset-0 -z-10 opacity-25">
          <Photo name="qusar" alt="" loading="lazy" className="size-full object-cover" />
        </div>
        <h2 className="display mx-auto max-w-3xl text-[clamp(2.2rem,1.5rem+2.8vw,4rem)] text-white">{HOME.cta.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/90">{HOME.cta.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/elaqe" variant="light" size="lg">Fərdi təklif al</ButtonLink>
          <ButtonLink to="/turlar" variant="glass" size="lg">Turlara bax</ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Stats />
      <Discover />
      <section className="mx-auto mt-24 max-w-[1100px] px-5 text-center sm:mt-32 sm:px-8">
        <h2 className="sr-only">Vədimiz</h2>
        <ScrollWords text={`${HOME.statement.lead} ${HOME.statement.tail}`} className="text-[clamp(1.9rem,1.2rem+2.4vw,3.4rem)] leading-[1.06]" />
      </section>
      <Places />
      <TourTypes />
      <Featured />
      <Hotels />
      <AboutTeaser />
      <Reviews />
      <Cta />
    </>
  )
}
