import { Clock, Users } from 'lucide-react'
import { Link } from 'react-router'

import type { Tour } from '../content/tours'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { Badge } from './Badge'
import { Photo } from './Photo'
import { Stars } from './Stars'

export function TourCard({ tour, className, priority }: { tour: Tour; className?: string; priority?: boolean }) {
  return (
    <article className={cx('group relative flex flex-col gap-4', className)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-sand">
        <Photo name={tour.photo} alt="" loading={priority ? 'eager' : 'lazy'} className="size-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hov:scale-[1.05]" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Badge tone="glass">{tour.category}</Badge>
          {tour.badge && <Badge tone="peach">{tour.badge}</Badge>}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-[12px] font-medium tracking-wide text-body uppercase">{tour.route}</p>
        <h3 className="font-sans text-[18px] leading-snug font-semibold text-ink">
          <Link to={`/turlar/${tour.slug}`} className="after:absolute after:inset-0 after:rounded-[var(--radius-md)] focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-brand">
            {tour.title}
          </Link>
        </h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-body">
          <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5" aria-hidden />{tour.days} gün</span>
          <span className="inline-flex items-center gap-1.5"><Users className="size-3.5" aria-hidden />Maks. {tour.groupMax}</span>
          <span className="inline-flex items-center gap-1.5"><Stars value={tour.rating} size={13} />{tour.rating.toFixed(1)} ({tour.reviews})</span>
        </div>
        <p className="mt-1 text-[14px] text-body">
          Nəfər başına <span className="text-[18px] font-semibold text-ink">{money(tour.price)}</span>-dan
        </p>
      </div>
    </article>
  )
}
