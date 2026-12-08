import { Compass } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Səhifə tapılmadı')
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-xl flex-col items-center justify-center gap-5 px-5 py-24 text-center">
      <span className="inline-flex size-16 items-center justify-center rounded-full bg-peach text-ink">
        <Compass className="size-7" aria-hidden />
      </span>
      <p className="eyebrow text-body">404</p>
      <h1 className="display text-[clamp(2.4rem,1.6rem+3vw,4rem)]">Bu marşrut xəritədə yoxdur</h1>
      <p className="text-[15px] leading-relaxed text-body">Axtardığınız səhifə silinmiş və ya ünvan yanlış yazılmış ola bilər.</p>
      <div className="flex flex-wrap justify-center gap-2">
        <ButtonLink to="/">Ana səhifəyə qayıt</ButtonLink>
        <ButtonLink to="/turlar" variant="outline">Turlara bax</ButtonLink>
      </div>
    </section>
  )
}
