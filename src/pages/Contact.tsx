import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useLocation, useSearchParams } from 'react-router'

import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { BRAND, CONTACT, FAQ } from '../content/site'
import { postJson } from '../lib/api'
import { useContent } from '../lib/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateEnquiry, type FieldErrors } from '../shared/validation'

export function Contact() {
  useDocumentTitle('Əlaqə')
  const [params] = useSearchParams()
  const { hash } = useLocation()
  const { tours, hotels } = useContent()
  const presetTour = tours.find((t) => t.slug === params.get('tur'))
  const presetHotel = hotels.find((h) => h.slug === params.get('otel'))
  const custom = params.get('nov') === 'fərdi'
  const [f, setF] = useState({
    topic: presetHotel ? CONTACT.topics[2] : custom ? CONTACT.topics[1] : presetTour ? CONTACT.topics[0] : '',
    tour: presetTour?.slug ?? '',
    name: '',
    email: '',
    phone: '',
    month: '',
    travellers: '2',
    budget: '',
    message: presetHotel
      ? `“${presetHotel.name}” oteli üçün mövcudluq və qiymət barədə məlumat almaq istəyirəm.`
      : presetTour
        ? `“${presetTour.title}” turu haqqında məlumat almaq istəyirəm.`
        : '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [serverError, setServerError] = useState('')
  const [sent, setSent] = useState<string | null>(null)
  useEffect(() => {
    if (hash === '#faq') document.getElementById('faq')?.scrollIntoView()
  }, [hash])

  const set = (k: keyof typeof f, v: string) => {
    setF((x) => ({ ...x, [k]: v }))
    if (errors[k]) setErrors((({ [k]: _omit, ...rest }) => rest)(errors))
  }
  async function submit(e: FormEvent) {
    e.preventDefault()
    const payload = { ...f, travellers: f.travellers ? Number(f.travellers) : undefined }
    const errs = validateEnquiry(payload)
    if (Object.keys(errs).length) {
      setErrors(errs)
      requestAnimationFrame(() => document.querySelector<HTMLElement>('form [aria-invalid="true"]')?.focus())
      return
    }
    setStatus('loading')
    setServerError('')
    const res = await postJson<{ reference: string }>('/api/enquiries', payload)
    if (!res.ok) {
      setStatus('error')
      setServerError(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
      return
    }
    setStatus('idle')
    setSent(res.data.reference)
  }

  return (
    <>
      <PageHero photo="baki" size="sm" eyebrow={CONTACT.eyebrow} title={CONTACT.title} crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Əlaqə' }]} />
      <div className="mx-auto mt-12 grid max-w-[1600px] gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16 lg:px-12">
        <section aria-labelledby="c-form" className="flex flex-col gap-6">
          <SectionHeading title={<span id="c-form">Bizə mesaj yazın</span>} size="md" lead={CONTACT.body} />
          {sent ? (
            <div className="flex flex-col items-start gap-4 rounded-[var(--radius-md)] bg-surface p-7 shadow-card">
              <FormMessage tone="success">
                <p className="font-semibold">Mesajınız göndərildi. Müraciət nömrəniz: {sent}.</p>
                <p>Komandamız 1 iş günü ərzində {f.email} ünvanına cavab verəcək.</p>
              </FormMessage>
              <Button variant="outline" onClick={() => { setSent(null); setF((x) => ({ ...x, message: '' })) }}>Yeni mesaj yaz</Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 rounded-[var(--radius-md)] bg-surface p-5 shadow-card sm:grid-cols-2 sm:p-7">
              <Field label="Mövzu" error={errors.topic}>
                <Select value={f.topic} onChange={(e) => set('topic', e.target.value)}>
                  <option value="">Mövzu seçin</option>
                  {CONTACT.topics.map((t) => <option key={t}>{t}</option>)}
                </Select>
              </Field>
              <Field label="Tur" optional>
                <Select value={f.tour} onChange={(e) => set('tour', e.target.value)}>
                  <option value="">Tur seçilməyib</option>
                  {tours.map((t) => <option key={t.slug} value={t.slug}>{t.title}</option>)}
                </Select>
              </Field>
              <Field label="Ad və soyad" error={errors.name}><Input autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} /></Field>
              <Field label="E-poçt" error={errors.email}><Input type="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value)} /></Field>
              <Field label="Telefon" optional error={errors.phone}><Input type="tel" autoComplete="tel" placeholder="+994" value={f.phone} onChange={(e) => set('phone', e.target.value)} /></Field>
              <Field label="Səyahət tarixi" optional><Input type="month" value={f.month} onChange={(e) => set('month', e.target.value)} /></Field>
              <Field label="Səyahətçi sayı" error={errors.travellers}><Input type="number" min={1} max={40} inputMode="numeric" value={f.travellers} onChange={(e) => set('travellers', e.target.value)} /></Field>
              <Field label="Adambaşı büdcə" optional>
                <Select value={f.budget} onChange={(e) => set('budget', e.target.value)}>
                  <option value="">Hələ dəqiqləşməyib</option>
                  {CONTACT.budgets.map((b) => <option key={b}>{b}</option>)}
                </Select>
              </Field>
              <Field label="Mesajınız" error={errors.message} className="sm:col-span-2">
                <Textarea value={f.message} onChange={(e) => set('message', e.target.value)} placeholder="Tarixlər, maraqlar, kiminlə səyahət edirsiniz…" />
              </Field>
              {status === 'error' && serverError && <div className="sm:col-span-2"><FormMessage tone="error">{serverError}</FormMessage></div>}
              <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                <p className="text-[12px] text-body">1 iş günü ərzində cavab veririk.</p>
                <Button type="submit" size="lg" loading={status === 'loading'} iconRight={<Send className="size-4" aria-hidden />}>Mesajı göndər</Button>
              </div>
            </form>
          )}
        </section>
        <aside aria-label="Ofis məlumatları" className="flex flex-col gap-5">
          <div className="overflow-hidden rounded-[var(--radius-md)]">
            <Photo name="seki" loading="lazy" className="aspect-[16/10] w-full object-cover" />
          </div>
          <ul className="flex flex-col gap-3 rounded-[var(--radius-md)] bg-peach p-6 text-[14px] text-ink">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />{BRAND.address}</li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0" aria-hidden />{BRAND.hours}</li>
            <li><a href={`tel:${BRAND.phoneHref}`} className="inline-flex min-h-10 items-center gap-3 font-medium hov:underline"><Phone className="size-4" aria-hidden />{BRAND.phone}</a></li>
            <li><a href={`mailto:${BRAND.email}`} className="inline-flex min-h-10 items-center gap-3 font-medium hov:underline"><Mail className="size-4" aria-hidden />{BRAND.email}</a></li>
          </ul>
          <div className="rounded-[var(--radius-md)] bg-surface p-6 shadow-card">
            <h2 className="font-sans text-[16px] font-semibold text-ink">Sosial şəbəkələrdə</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-body">Yeni marşrutlar və səyahət hekayələri üçün bizi izləyin.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {BRAND.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-full bg-sand px-4 text-[13px] font-medium text-ink hov:bg-peach">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <section id="faq" className="mx-auto mt-28 max-w-[1100px] scroll-mt-8 px-5 sm:px-8" aria-labelledby="faq-title">
        <SectionHeading eyebrow="Səyahətdən əvvəl" title={<span id="faq-title">Tez-tez verilən suallar</span>} size="md" align="center" />
        <Accordion className="mt-10" items={FAQ.map((x) => ({ title: x.q, body: x.a }))} />
      </section>
    </>
  )
}
