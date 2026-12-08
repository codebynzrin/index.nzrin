import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { DESTINATIONS as SEED_DESTINATIONS, type Destination } from '../content/destinations'
import { HOTELS as SEED_HOTELS, type Hotel } from '../content/hotels'
import { REVIEWS as SEED_REVIEWS } from '../content/reviews'
import { TOURS as SEED_TOURS, type Tour } from '../content/tours'
import { apiGet } from './api'

export type SiteReview = {
  id: string
  name: string
  from: string
  rating: number
  title: string
  body: string
  date: string
  tourSlug: string
  tourTitle?: string
}

type Bootstrap = {
  destinations: Destination[]
  tours: Tour[]
  hotels: Hotel[]
  reviews: SiteReview[]
}

const seedReviews = (tours: Tour[]): SiteReview[] =>
  SEED_REVIEWS.map(({ tour, ...rest }) => ({
    ...rest,
    tourSlug: tour,
    tourTitle: tours.find((t) => t.slug === tour)?.title,
  }))

const seedContent = (): Bootstrap => ({
  destinations: SEED_DESTINATIONS,
  tours: SEED_TOURS,
  hotels: SEED_HOTELS,
  reviews: seedReviews(SEED_TOURS),
})

type ContentState = Bootstrap & {
  status: 'loading' | 'ready' | 'error'
  error: string
  reload: () => Promise<void>
}

const Ctx = createContext<ContentState | null>(null)

/**
 * Content is served by the Express API from MongoDB. The bundled seed copy is
 * only a fallback for when the API is unreachable (it is the same demo data,
 * so the design never flashes empty).
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Bootstrap>(seedContent)
  const [status, setStatus] = useState<ContentState['status']>('loading')
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    try {
      const fresh = await apiGet<Bootstrap>('/api/bootstrap')
      setData({
        destinations: fresh.destinations ?? [],
        tours: fresh.tours ?? [],
        hotels: fresh.hotels ?? [],
        reviews: fresh.reviews ?? [],
      })
      setStatus('ready')
      setError('')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Məlumatlar yüklənmədi.')
    }
  }, [])

  useEffect(() => {
    void reload()
  }, [reload])

  const value = useMemo<ContentState>(() => ({ ...data, status, error, reload }), [data, status, error, reload])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useContent() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useContent must be used inside ContentProvider')
  return ctx
}
