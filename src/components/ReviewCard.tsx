import { Quote } from 'lucide-react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'
import { formatDate } from '../lib/format'
import { Stars } from './Stars'

export type ReviewLike = {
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

export function ReviewCard({ review, className, showTour = true }: { review: ReviewLike; className?: string; showTour?: boolean }) {
  const initials = review.name.split(/\s|&/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('')
  return (
    <article className={cx('flex h-full flex-col gap-4 rounded-[var(--radius-md)] bg-surface p-7 shadow-card', className)}>
      <div className="flex items-center justify-between">
        <Stars value={review.rating} />
        <Quote className="size-6 text-peach-2" aria-hidden />
      </div>
      <h3 className="font-sans text-[17px] leading-snug font-semibold text-ink">{review.title}</h3>
      <p className="flex-1 text-[14px] leading-relaxed text-body">{review.body}</p>
      <div className="flex items-center gap-3 border-t border-line pt-4">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-peach text-[13px] font-semibold text-ink" aria-hidden>
          {initials}
        </span>
        <div className="min-w-0 text-[13px]">
          <p className="font-semibold text-ink">{review.name} <span className="font-normal text-body">· {review.from}</span></p>
          <p className="text-body">
            {showTour && review.tourTitle ? (
              <Link to={`/turlar/${review.tourSlug}`} className="relative z-10 underline-offset-2 hov:text-ink hov:underline">
                {review.tourTitle}
              </Link>
            ) : null}
            {showTour && review.tourTitle ? ' · ' : ''}
            {formatDate(review.date, 'month')}
          </p>
        </div>
      </div>
    </article>
  )
}
