import { Heart, MapPin, Star, Wifi } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'

import type { Hotel } from '../content/hotels'
import { useAuth } from '../lib/auth'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { Badge } from './Badge'
import { HotelBookingDialog } from './HotelBookingDialog'
import { Photo } from './Photo'

export function HotelCard({ hotel, className }: { hotel: Hotel; className?: string }) {
  const navigate = useNavigate()
  const { user, toggleFavorite } = useAuth()
  const [booking, setBooking] = useState(false)
  const favorite = Boolean(user?.favorites.some((item) => item.type === 'hotel' && item.slug === hotel.slug))

  function toggle() {
    if (!user) return navigate('/giris?next=/oteller')
    void toggleFavorite('hotel', hotel.slug)
  }

  return (
    <>
      <article className={cx('group flex flex-col overflow-hidden rounded-[var(--radius-md)] bg-surface shadow-card', className)}>
        <div className="relative aspect-[3/2] overflow-hidden bg-sand">
          <Photo name={hotel.photo} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hov:scale-[1.05]" />
          {hotel.badge && <Badge tone="peach" className="absolute top-3 left-3">{hotel.badge}</Badge>}
          <span className="absolute top-3 right-3 inline-flex h-7 items-center gap-1 rounded-full bg-white/95 px-2.5 text-[12px] font-semibold text-ink backdrop-blur">
            <Star className="size-3.5 fill-sun text-sun" aria-hidden />
            {hotel.rating.toFixed(1)}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-sans text-[18px] leading-snug font-semibold text-ink">{hotel.name}</h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-body">
                <MapPin className="size-3.5" aria-hidden />
                {hotel.place} · {hotel.type}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={toggle}
                aria-label={favorite ? 'Sevimlilərdən çıxar' : 'Sevimlilərə əlavə et'}
                aria-pressed={favorite}
                className={cx('inline-flex size-8 items-center justify-center rounded-full border transition-colors', favorite ? 'border-danger/30 bg-danger-soft text-danger' : 'border-line text-body hover:border-ink/40 hover:text-ink')}
              >
                <Heart className={cx('size-4', favorite && 'fill-current')} aria-hidden />
              </button>
              <p className="text-[12px] text-body" aria-label={`${hotel.stars} ulduz`}>
                <span className="text-sun">{'★'.repeat(hotel.stars)}</span>
              </p>
            </div>
          </div>
          <p className="text-[14px] leading-relaxed text-body">{hotel.summary}</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="İmkanlar">
            {hotel.amenities.slice(0, 4).map((a) => (
              <li key={a} className="rounded-full bg-sand px-2.5 py-1 text-[12px] text-ink">{a}</li>
            ))}
            {hotel.amenities.length > 4 && (
              <li className="rounded-full bg-sand px-2.5 py-1 text-[12px] text-ink">+{hotel.amenities.length - 4}</li>
            )}
          </ul>
          <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
            <p className="text-[13px] text-body">
              gecəlik <span className="block text-[19px] font-semibold text-ink">{money(hotel.price)}</span>
            </p>
            <button
              type="button"
              onClick={() => setBooking(true)}
              className="inline-flex h-10 items-center rounded-full border border-ink/70 px-4 text-[13px] font-medium text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Rezervasiya et
            </button>
          </div>
          <p className="inline-flex items-center gap-1.5 text-[12px] text-body">
            <Wifi className="size-3.5" aria-hidden />
            {hotel.reviews} rəy · {hotel.address}
          </p>
        </div>
      </article>
      <HotelBookingDialog hotel={hotel} open={booking} onClose={() => setBooking(false)} />
    </>
  )
}
