import { Check, Eye, EyeOff, LockKeyhole, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Checkbox, Field, FormMessage, Input } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { useAuth } from '../lib/auth'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const PERKS = [
  { icon: Users, title: 'Qrupunuzu idarə edin', body: 'Səyahətçi məlumatlarını bir yerdə saxlayın.' },
  { icon: Sparkles, title: 'Fərdi təkliflər', body: 'Tarix və maraqlarınıza uyğun marşrutlar alın.' },
  { icon: ShieldCheck, title: 'Sürətli rezervasiya', body: 'Rezervasiyalarınızı onlayn izləyin.' },
]

function AuthLayout({
  photo,
  eyebrow,
  title,
  lead,
  children,
  alt,
}: {
  photo: 'seki' | 'susa'
  eyebrow: string
  title: string
  lead: string
  children: ReactNode
  alt: ReactNode
}) {
  return (
    <>
      <PageHero photo={photo} size="sm" eyebrow={eyebrow} title={title} crumbs={[{ label: 'Ana səhifə', to: '/' }, { label: eyebrow }]} />
      <div className="mx-auto mt-10 max-w-[1200px] px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-[var(--radius-md)] bg-surface shadow-card lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center gap-6 p-6 sm:p-10">
            <p className="text-[14px] leading-relaxed text-body">{lead}</p>
            {children}
            <p className="text-[13px] text-body">{alt}</p>
          </div>
          <div className="relative hidden min-h-[480px] lg:block">
            <Photo name={photo} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(9_22_18/0.15),rgb(9_22_18/0.8))]" />
            <ul className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-8 text-white on-dark">
              {PERKS.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur">
                    <p.icon className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold">{p.title}</p>
                    <p className="text-[12px] text-white/85">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

function PasswordInput({ value, onChange, error, autoComplete }: { value: string; onChange: (v: string) => void; error?: string; autoComplete: string }) {
  const [show, setShow] = useState(false)
  return (
    <Field label="Şifrə" error={error}>
      <div className="relative">
        <Input type={show ? 'text' : 'password'} autoComplete={autoComplete} value={value} onChange={(e) => onChange(e.target.value)} className="pr-12" />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? 'Şifrəni gizlət' : 'Şifrəni göstər'}
          className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-body transition-colors hover:bg-sand"
        >
          {show ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
        </button>
      </div>
    </Field>
  )
}

function useNextPath() {
  const [params] = useSearchParams()
  const raw = params.get('next') ?? '/'
  return raw.startsWith('/') && !raw.startsWith('//') ? raw : '/'
}

export function Login() {
  useDocumentTitle('Giriş')
  const navigate = useNavigate()
  const next = useNextPath()
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setFormError('')
    setLoading(true)
    const res = await signIn({ email, password })
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      if (!res.fieldErrors) setFormError(res.error ?? 'Giriş alınmadı. Yenidən cəhd edin.')
      return
    }
    navigate(next)
  }

  return (
    <AuthLayout
      photo="seki"
      eyebrow="Giriş"
      title="Yenidən xoş gəldiniz"
      lead="Hesabınıza daxil olun, rezervasiyalarınızı və fərdi təkliflərinizi görün."
      alt={<>Hesabınız yoxdur? <Link to={`/qeydiyyat${next !== '/' ? `?next=${encodeURIComponent(next)}` : ''}`} className="font-semibold text-ink underline underline-offset-4">Qeydiyyatdan keçin</Link></>}
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <Field label="E-poçt" error={errors.email}>
          <Input type="email" autoComplete="email" placeholder="ad@nümunə.az" value={email} onChange={(e) => { setEmail(e.target.value); setErrors((x) => ({ ...x, email: '' })) }} />
        </Field>
        <PasswordInput value={password} onChange={(v) => { setPassword(v); setErrors((x) => ({ ...x, password: '' })) }} error={errors.password} autoComplete="current-password" />
        {formError && <FormMessage tone="error">{formError}</FormMessage>}
        <Button type="submit" size="lg" loading={loading} icon={<LockKeyhole className="size-4" aria-hidden />}>Daxil ol</Button>
        <p className="text-[12px] leading-relaxed text-body">
          Sessiya httpOnly cookie və MongoDB session store ilə qorunur. Demo hesab: aysel@example.com / Customer123!
        </p>
      </form>
    </AuthLayout>
  )
}

export function Register() {
  useDocumentTitle('Qeydiyyat')
  const navigate = useNavigate()
  const next = useNextPath()
  const { signUp } = useAuth()
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (k: keyof typeof f, v: string) => {
    setF((x) => ({ ...x, [k]: v }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: '' }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setFormError('')
    if (!terms) {
      setErrors({ terms: 'Davam etmək üçün şərtləri qəbul edin.' })
      return
    }
    if (f.confirm !== f.password) {
      setErrors({ confirm: 'Şifrələr uyğun gəlmir.' })
      return
    }
    setLoading(true)
    const res = await signUp({ name: f.name, email: f.email, phone: f.phone, password: f.password, passwordConfirm: f.confirm })
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      if (!res.fieldErrors) setFormError(res.error ?? 'Qeydiyyat alınmadı. Yenidən cəhd edin.')
      return
    }
    navigate(next)
  }

  return (
    <AuthLayout
      photo="susa"
      eyebrow="Qeydiyyat"
      title="Hesab yaradın"
      lead="Bir dəqiqədə qeydiyyatdan keçin: rezervasiyalarınızı izləyin və fərdi təkliflər alın."
      alt={<>Artıq hesabınız var? <Link to={`/giris${next !== '/' ? `?next=${encodeURIComponent(next)}` : ''}`} className="font-semibold text-ink underline underline-offset-4">Daxil olun</Link></>}
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <Field label="Ad və soyad" error={errors.name}>
          <Input autoComplete="name" placeholder="Aysel Məmmədova" value={f.name} onChange={(e) => set('name', e.target.value)} />
        </Field>
        <Field label="E-poçt" error={errors.email}>
          <Input type="email" autoComplete="email" placeholder="ad@nümunə.az" value={f.email} onChange={(e) => set('email', e.target.value)} />
        </Field>
        <Field label="Telefon nömrəsi" error={errors.phone}>
          <Input type="tel" autoComplete="tel" placeholder="+994 50 123 45 67" value={f.phone} onChange={(e) => set('phone', e.target.value)} />
        </Field>
        <PasswordInput value={f.password} onChange={(v) => set('password', v)} error={errors.password} autoComplete="new-password" />
        <Field label="Şifrəni təkrarlayın" error={errors.confirm}>
          <Input type="password" autoComplete="new-password" value={f.confirm} onChange={(e) => set('confirm', e.target.value)} />
        </Field>
        <Checkbox
          label={<>Mən <Link to="/elaqe" className="font-medium text-ink underline underline-offset-2">istifadə şərtlərini</Link> və məxfilik siyasətini qəbul edirəm.</>}
          error={errors.terms}
          checked={terms}
          onChange={(e) => { setTerms(e.target.checked); setErrors((x) => ({ ...x, terms: '' })) }}
        />
        {formError && <FormMessage tone="error">{formError}</FormMessage>}
        <Button type="submit" size="lg" loading={loading} icon={<Check className="size-4" aria-hidden />}>Hesab yarat</Button>
        <p className="text-[12px] leading-relaxed text-body">
          Məlumatlarınız MongoDB-də saxlanılır, şifrə bcrypt ilə hash edilir.
        </p>
      </form>
    </AuthLayout>
  )
}
