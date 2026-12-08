import { useState, type FormEvent, type ReactNode } from 'react'

import type { Destination } from '../content/destinations'
import type { Hotel } from '../content/hotels'
import type { Tour } from '../content/tours'
import { apiPatch, apiPost } from '../lib/api'
import { IMAGES, type PhotoKey } from '../lib/images'
import { Button } from './Button'
import { Field, FormMessage, Input, Select, Textarea } from './Field'
import { Modal } from './Modal'

export type AdminKind = 'tour' | 'hotel' | 'destination'
type AnyItem = Tour | Hotel | Destination
type FormState = Record<string, string | boolean>

const PHOTOS = Object.keys(IMAGES) as PhotoKey[]

const DEFAULTS: Record<AdminKind, FormState> = {
  tour: {
    title: '', slug: '', summary: '', category: 'Günlük', days: '1', price: '100', groupMax: '12', pace: 'Rahat',
    photo: 'qebele', route: '', destinations: '', badge: '', featured: false,
  },
  hotel: {
    name: '', slug: '', place: '', destination: '', type: 'Kurort', stars: '4', price: '150', rating: '8.5',
    photo: 'hotelQafqaz', address: '', summary: '', amenities: '', badge: '',
  },
  destination: {
    name: '', slug: '', region: '', photo: 'qebele', summary: '', intro: '', bestTime: '', gettingThere: '',
    location: '', coordinates: '40.4, 49.8',
  },
}

function initial(kind: AdminKind, item?: AnyItem): FormState {
  if (!item) return { ...DEFAULTS[kind] }
  if (kind === 'tour') {
    const t = item as Tour
    return {
      title: t.title, slug: t.slug, summary: t.summary, category: t.category, days: String(t.days), price: String(t.price),
      groupMax: String(t.groupMax), pace: t.pace, photo: t.photo, route: t.route, destinations: t.destinations.join(', '),
      badge: t.badge ?? '', featured: Boolean(t.featured),
    }
  }
  if (kind === 'hotel') {
    const h = item as Hotel
    return {
      name: h.name, slug: h.slug, place: h.place, destination: h.destination ?? '', type: h.type, stars: String(h.stars),
      price: String(h.price), rating: String(h.rating), photo: h.photo, address: h.address, summary: h.summary,
      amenities: h.amenities.join(', '), badge: h.badge ?? '',
    }
  }
  const d = item as Destination
  return {
    name: d.name, slug: d.slug, region: d.region, photo: d.photo, summary: d.summary, intro: d.intro,
    bestTime: d.bestTime, gettingThere: d.gettingThere, location: d.location, coordinates: d.coordinates,
  }
}

function payloadOf(kind: AdminKind, f: FormState) {
  const split = (value: string) => value.split(',').map((s) => s.trim()).filter(Boolean)
  if (kind === 'tour') {
    return {
      title: f.title, slug: f.slug, summary: f.summary, category: f.category, days: Number(f.days), price: Number(f.price),
      groupMax: Number(f.groupMax), pace: f.pace, photo: f.photo, route: f.route, destinations: split(String(f.destinations)),
      badge: String(f.badge) || undefined, featured: Boolean(f.featured),
    }
  }
  if (kind === 'hotel') {
    return {
      name: f.name, slug: f.slug, place: f.place, destination: String(f.destination) || undefined, type: f.type,
      stars: Number(f.stars), price: Number(f.price), rating: Number(f.rating), photo: f.photo, address: f.address,
      summary: f.summary, amenities: split(String(f.amenities)), badge: String(f.badge) || undefined,
    }
  }
  return {
    name: f.name, slug: f.slug, region: f.region, photo: f.photo, summary: f.summary, intro: f.intro,
    bestTime: f.bestTime, gettingThere: f.gettingThere, location: f.location, coordinates: f.coordinates,
  }
}

const RESOURCE: Record<AdminKind, string> = { tour: 'tours', hotel: 'hotels', destination: 'destinations' }

export function AdminForm({ kind, item, onSaved, onClose }: { kind: AdminKind; item?: AnyItem; onSaved: () => void; onClose: () => void }) {
  const [f, setF] = useState<FormState>(() => initial(kind, item))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key: string, value: string | boolean) => {
    setF((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: '' }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setFormError('')
    setErrors({})
    try {
      const body = payloadOf(kind, f)
      if (item) await apiPatch(`/api/admin/${RESOURCE[kind]}/${(item as { slug: string }).slug}`, body)
      else await apiPost(`/api/admin/${RESOURCE[kind]}`, body)
      onSaved()
    } catch (error) {
      const apiError = error as { message?: string; fieldErrors?: Record<string, string> }
      setFormError(apiError.message ?? 'Yadda saxlanmadı.')
      if (apiError.fieldErrors) setErrors(apiError.fieldErrors)
    } finally {
      setLoading(false)
    }
  }

  const field = (key: string, label: string, props: { type?: string; optional?: boolean } = {}) => (
    <Field label={label} optional={props.optional} error={errors[key]}>
      <Input type={props.type ?? 'text'} value={String(f[key] ?? '')} onChange={(e) => set(key, e.target.value)} />
    </Field>
  )

  const photoField = (
    <Field label="Foto" error={errors.photo}>
      <Select value={String(f.photo)} onChange={(e) => set('photo', e.target.value)}>
        {PHOTOS.map((photo) => <option key={photo} value={photo}>{photo}</option>)}
      </Select>
    </Field>
  )

  const Row = ({ children }: { children: ReactNode }) => <div className="grid gap-4 sm:grid-cols-2">{children}</div>

  return (
    <Modal open onClose={onClose} title={item ? 'Redaktə et' : 'Yeni qeyd'}>
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <Row>
          {kind === 'tour' && (
            <>
              {field('title', 'Başlıq')}
              {field('slug', 'Slug')}
              <Field label="Növ" error={errors.category}>
                <Select value={String(f.category)} onChange={(e) => set('category', e.target.value)}>
                  {['Günlük', 'Həftəsonu', 'Çoxgünlük'].map((c) => <option key={c}>{c}</option>)}
                </Select>
              </Field>
              {field('days', 'Gün sayı', { type: 'number' })}
              {field('price', 'Qiymət (₼)', { type: 'number' })}
              {field('groupMax', 'Maks. qrup', { type: 'number' })}
              <Field label="Temp" error={errors.pace}>
                <Select value={String(f.pace)} onChange={(e) => set('pace', e.target.value)}>
                  {['Rahat', 'Orta', 'Aktiv'].map((p) => <option key={p}>{p}</option>)}
                </Select>
              </Field>
              {photoField}
              {field('route', 'Marşrut')}
              {field('destinations', 'Məkan slug-ları')}
              {field('badge', 'Etiket', { optional: true })}
              <label className="flex min-h-11 items-center gap-3 self-end text-[14px] text-ink">
                <input type="checkbox" checked={Boolean(f.featured)} onChange={(e) => set('featured', e.target.checked)} className="size-4 accent-[var(--color-brand)]" />
                Ana səhifədə seçilmiş
              </label>
            </>
          )}
          {kind === 'hotel' && (
            <>
              {field('name', 'Otel adı')}
              {field('slug', 'Slug')}
              {field('place', 'Şəhər / bölgə')}
              {field('destination', 'Məkan slug-u', { optional: true })}
              <Field label="Növ" error={errors.type}>
                <Select value={String(f.type)} onChange={(e) => set('type', e.target.value)}>
                  {['Kurort', 'Butik', 'Şəhər', 'Eko', 'Qonaq evi'].map((t) => <option key={t}>{t}</option>)}
                </Select>
              </Field>
              {field('stars', 'Ulduz', { type: 'number' })}
              {field('price', 'Gecəlik qiymət (₼)', { type: 'number' })}
              {field('rating', 'Reytinq (0–10)', { type: 'number' })}
              {photoField}
              {field('address', 'Ünvan')}
              {field('badge', 'Etiket', { optional: true })}
              {field('amenities', 'İmkanlar (vergüllə)')}
            </>
          )}
          {kind === 'destination' && (
            <>
              {field('name', 'Ad')}
              {field('slug', 'Slug')}
              {field('region', 'Bölgə')}
              {photoField}
              {field('bestTime', 'Ən yaxşı vaxt')}
              {field('gettingThere', 'Necə getməli')}
              {field('location', 'Yerləşmə')}
              {field('coordinates', 'Koordinatlar')}
            </>
          )}
        </Row>

        <Field label={kind === 'destination' ? 'Qısa təsvir' : 'Qısa təsvir'} error={errors.summary}>
          <Textarea value={String(f.summary)} onChange={(e) => set('summary', e.target.value)} className="min-h-20" />
        </Field>

        {kind === 'destination' && (
          <Field label="Ətraflı mətn" error={errors.intro}>
            <Textarea value={String(f.intro)} onChange={(e) => set('intro', e.target.value)} />
          </Field>
        )}

        {formError && <FormMessage tone="error">{formError}</FormMessage>}
        <div className="flex justify-end gap-2 border-t border-line pt-4">
          <Button variant="ghost" onClick={onClose}>İmtina</Button>
          <Button type="submit" loading={loading}>{item ? 'Yadda saxla' : 'Yarat'}</Button>
        </div>
      </form>
    </Modal>
  )
}
