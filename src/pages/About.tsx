import { ButtonLink } from '../components/Button'
import { FeatureCard } from '../components/FeatureCard'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ABOUT } from '../content/site'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function About() {
  useDocumentTitle('Haqqımızda')
  return (
    <>
      <PageHero
        photo="about"
        eyebrow={ABOUT.eyebrow}
        title={ABOUT.title}
        lead={ABOUT.lead}
        crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Haqqımızda' }]}
      />

      <section className="mx-auto mt-16 grid max-w-[1600px] gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-12" aria-labelledby="story">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Hekayəmiz" title={<span id="story">Kiçik bir ofisdən böyük marşruta</span>} size="md" />
          {ABOUT.story.map((p) => (
            <p key={p.slice(0, 24)} className="max-w-2xl text-[16px] leading-relaxed text-body">{p}</p>
          ))}
          <dl className="mt-2 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
            {ABOUT.stats.map((s) => (
              <div key={s.label}>
                <dd className="display text-[2.2rem] text-ink">{s.value}</dd>
                <dt className="mt-1 text-[12px] text-body">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid gap-4 self-start">
          <div className="overflow-hidden rounded-[var(--radius-md)]">
            <Photo name="seki" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-[var(--radius-md)]">
            <Photo name="qusar" loading="lazy" className="aspect-[16/9] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-labelledby="values">
        <SectionHeading eyebrow="Dəyərlərimiz" title={<span id="values">Necə işləyirik</span>} size="md" lead="Azərbaycanı tanıtmaq üçün seçdiyimiz dörd prinsip." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {ABOUT.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05}>
              <FeatureCard index={i + 1} title={v.title} body={v.body} className="h-full min-h-[200px]" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="grid items-center gap-8 overflow-hidden rounded-[var(--radius-md)] bg-slate p-8 text-white on-dark sm:p-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-5">
            <h2 className="display text-[clamp(2rem,1.4rem+2vw,3.2rem)] text-white">Birlikdə səyahət edək</h2>
            <p className="max-w-xl text-[15px] leading-relaxed text-white/85">Qrupunuz, tarixləriniz və istəkləriniz barədə yazın — marşrutu sizin üçün quraq.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/elaqe" variant="light">Bizimlə əlaqə</ButtonLink>
              <ButtonLink to="/turlar" variant="glass">Turlara bax</ButtonLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-[var(--radius-sm)]">
            <Photo name="lenkeran" loading="lazy" className="aspect-[16/10] w-full object-cover" />
          </div>
        </Reveal>
      </section>
    </>
  )
}
