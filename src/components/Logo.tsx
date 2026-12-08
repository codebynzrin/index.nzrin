import { Link } from 'react-router'

import { BRAND } from '../content/site'
import { cx } from '../lib/cx'

/** Wordmark with a small mountain-and-sun mark. `light` for use on photography. */
export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label={`${BRAND.fullName}, ana səhifə`} className={cx('inline-flex min-h-10 items-center gap-2 rounded-md', light ? 'text-white on-dark' : 'text-ink', className)}>
      <svg viewBox="0 0 30 30" className="size-7" aria-hidden>
        <circle cx="23" cy="7" r="3" fill="currentColor" opacity="0.8" />
        <path d="M1.5 24 10 9l6.5 11.5L20 15l8.5 9z" fill="currentColor" />
        <path d="M2 24h26" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      </svg>
      <span className="font-sans text-[17px] font-semibold tracking-[0.12em]">{BRAND.name}</span>
    </Link>
  )
}
