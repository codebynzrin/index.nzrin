import { ArrowUpRight, Heart } from 'lucide-react'
import { Link, useNavigate } from 'react-router'

import type { Destination } from '../content/destinations'
import { useAuth } from '../lib/auth'
import { cx } from '../lib/cx'
import { Photo } from './Photo'

/** Tall photo card with the name over a gradient, used for destinations. */
export function DestinationCard({ d, tours, className }: { d: Destination; tours: number; className?: string }) {
  const navigate = useNavigate()
  const { user, toggleFavorite } = useAuth()
  const favorite = Boolean(user?.favorites.some((item) => item.type === 'destination' && item.slug === d.slug))

  function toggle() {
    if (!user) return navigate('/giris?next=/mekanlar')
    void toggleFavorite('destination', d.slug)
  }

  return (
    <div className={cx('group relative isolate', className)}>
      <Link to={`/mekanlar/${d.slug}`} className="relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-[var(--radius-md)] bg-ink p-6 text-white on-dark">
        <Photo name={d.photo} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hov:scale-[1.06]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_30%,rgb(13_28_23/0.86)_100%)]" />
        <span className="absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-full border border-white/80 transition-colors group-hov:bg-white group-hov:text-ink">
          <ArrowUpRight className="size-5" aria-hidden />
        </span>
        <p className="eyebrow text-white">{d.region} · {tours} tur</p>
        <h3 className="display mt-2 text-[2rem] text-white">{d.name}</h3>
        <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-white/90">{d.summary}</p>
      </Link>
      <button
        type="button"
        onClick={toggle}
        aria-label={favorite ? `${d.name} sevimlilərdən çıxarılsın` : `${d.name} sevimlilərə əlavə edilsin`}
        aria-pressed={favorite}
        className={cx(
          'absolute top-4 left-4 z-10 inline-flex size-10 items-center justify-center rounded-full border backdrop-blur transition-colors',
          favorite ? 'border-danger/40 bg-danger-soft text-danger' : 'border-white/80 bg-black/20 text-white hover:bg-white hover:text-ink',
        )}
      >
        <Heart className={cx('size-5', favorite && 'fill-current')} aria-hidden />
      </button>
    </div>
  )
}
