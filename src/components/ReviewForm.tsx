import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { apiPost } from '../lib/api'
import { useAuth } from '../lib/auth'
import { useContent } from '../lib/content'
import { Button } from './Button'
import { Field, FormMessage, Input, Select, Textarea } from './Field'

export function ReviewForm({ tourSlug }: { tourSlug: string }) {
  const { user } = useAuth()
  const { reload } = useContent()
  const [rating, setRating] = useState('5')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  if (!user) {
    return (
      <div className="rounded-[var(--radius-md)] bg-sand/70 p-5 text-[14px] text-body">
        Rəy yazmaq üçün <Link to="/giris" className="font-semibold text-ink underline underline-offset-2">hesabınıza daxil olun</Link>.
      </div>
    )
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setErrors({})
    setSuccess('')
    try {
      await apiPost('/api/reviews', { tour: tourSlug, rating: Number(rating), title, body })
      setTitle('')
      setBody('')
      setRating('5')
      setSuccess('Rəyiniz yayımlandı. Təşəkkür edirik!')
      await reload()
    } catch (err) {
      const apiError = err as { message?: string; fieldErrors?: Record<string, string> }
      setError(apiError.message ?? 'Rəy göndərilmədi.')
      if (apiError.fieldErrors) setErrors(apiError.fieldErrors)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4 rounded-[var(--radius-md)] bg-surface p-5 shadow-card sm:p-6">
      <div>
        <h3 className="font-sans text-[17px] font-semibold text-ink">Rəy yazın</h3>
        <p className="mt-1 text-[13px] text-body">Bu turu səyahət etdinizsə, təcrübənizi paylaşın.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-[140px_minmax(0,1fr)]">
        <Field label="Reytinq" error={errors.rating}>
          <Select value={rating} onChange={(e) => setRating(e.target.value)}>
            {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{'★'.repeat(value)} ({value})</option>)}
          </Select>
        </Field>
        <Field label="Başlıq" error={errors.title}>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Bir cümlə ilə təəssüratınız" />
        </Field>
      </div>
      <Field label="Rəy" error={errors.body}>
        <Textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Nə xoşunuza gəldi, bələdçi, qrup, təşkilatçılıq…" />
      </Field>
      {error && <FormMessage tone="error">{error}</FormMessage>}
      {success && <FormMessage tone="success">{success}</FormMessage>}
      <Button type="submit" loading={loading} className="self-start">Rəyi göndər</Button>
    </form>
  )
}
