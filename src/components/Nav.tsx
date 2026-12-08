import { ChevronDown, LogOut, Menu, ShieldCheck, UserRound } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { DESTINATIONS } from '../content/destinations'
import { NAV } from '../content/site'
import { useAuth } from '../lib/auth'
import { cx } from '../lib/cx'
import { ButtonLink, IconButton } from './Button'
import { Logo } from './Logo'
import { Modal } from './Modal'

function PlacesMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const id = useId()
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  const active = pathname.startsWith('/mekanlar')
  return (
    <div ref={ref} className="relative">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={cx('inline-flex h-10 items-center gap-1 rounded-full px-4 text-[13px] font-medium text-white transition-colors hov:bg-white/15 on-dark', (active || open) && 'bg-white/15')}
      >
        Məkanlar
        <ChevronDown className={cx('size-3.5 transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[calc(100%+10px)] left-1/2 z-50 w-[min(92vw,560px)] -translate-x-1/2 rounded-[var(--radius-md)] bg-surface p-3 shadow-lift"
          >
            <ul className="grid grid-cols-2 gap-1">
              {DESTINATIONS.map((d) => (
                <li key={d.slug}>
                  <Link to={`/mekanlar/${d.slug}`} className="flex flex-col rounded-[var(--radius-sm)] px-3 py-2.5 transition-colors hov:bg-sand">
                    <span className="text-[14px] font-semibold text-ink">{d.name}</span>
                    <span className="text-[12px] text-body">{d.region}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/mekanlar" className="mt-2 flex min-h-10 items-center justify-center rounded-[var(--radius-sm)] bg-peach text-[13px] font-semibold text-ink hov:bg-peach-2">
              Bütün məkanlar
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** The header that sits inside the top photo card on every page. */
export function Nav() {
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  const { user, signOut } = useAuth()
  useEffect(() => setMenu(false), [pathname])
  const pill = 'inline-flex h-10 items-center rounded-full px-4 text-[13px] font-medium text-white transition-colors hov:bg-white/15 on-dark'
  return (
    <header className="relative z-40 flex items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-5 lg:px-7">
      <Logo light />
      <nav aria-label="Əsas menyu" className="glass absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full p-1 xl:flex">
        {NAV.map((n) =>
          n.menu ? (
            <PlacesMenu key={n.to} />
          ) : (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => cx(pill, isActive && 'bg-white/15')}>
              {n.label}
            </NavLink>
          ),
        )}
      </nav>
      <div className="flex items-center gap-2">
        {user ? (
          <div className="hidden items-center gap-1 sm:flex">
            <Link to="/hesab" className="inline-flex h-10 items-center gap-2 rounded-full bg-white/15 px-3 text-[13px] font-medium text-white backdrop-blur transition-colors hov:bg-white/25">
              <UserRound className="size-4" aria-hidden />
              {user.name.split(' ')[0]}
            </Link>
            {user.role === 'admin' && (
              <Link to="/admin" aria-label="Admin panel" className="glass inline-flex size-10 items-center justify-center rounded-full text-white transition-colors hov:bg-white/25">
                <ShieldCheck className="size-4" aria-hidden />
              </Link>
            )}
            <IconButton tone="outlineLight" size="sm" className="glass border-0" aria-label="Hesabdan çıx" onClick={() => void signOut()}>
              <LogOut className="size-4" aria-hidden />
            </IconButton>
          </div>
        ) : (
          <div className="hidden items-center gap-1.5 sm:flex">
            <NavLink to="/giris" className={pill}>
              Giriş
            </NavLink>
            <ButtonLink to="/qeydiyyat" variant="light" size="sm" className="h-10 px-4">
              Qeydiyyat
            </ButtonLink>
          </div>
        )}
        <IconButton tone="outlineLight" size="sm" className="glass border-0 xl:hidden" aria-label="Menyunu aç" aria-expanded={menu} onClick={() => setMenu(true)}>
          <Menu className="size-5" aria-hidden />
        </IconButton>
      </div>
      <Modal open={menu} onClose={() => setMenu(false)} title="Menyu" side>
        <nav aria-label="Mobil menyu" className="flex flex-col">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => cx('flex min-h-12 items-center border-b border-line text-[17px] font-medium text-ink', isActive && 'text-brand')}>
              {n.label}
            </NavLink>
          ))}
          {user && (
            <>
              <NavLink to="/hesab" className="flex min-h-12 items-center border-b border-line text-[17px] font-medium text-ink">
                Hesabım
              </NavLink>
              <NavLink to="/hesab?tab=orders" className="flex min-h-12 items-center border-b border-line text-[17px] font-medium text-ink">
                Sifarişlərim
              </NavLink>
            </>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin" className="flex min-h-12 items-center border-b border-line text-[17px] font-medium text-ink">
              Admin panel
            </NavLink>
          )}
          <p className="eyebrow mt-6 mb-2 text-body">Məkanlar</p>
          <div className="flex flex-wrap gap-2">
            {DESTINATIONS.map((d) => (
              <Link key={d.slug} to={`/mekanlar/${d.slug}`} className="inline-flex h-10 items-center rounded-full bg-sand px-4 text-[13px] font-medium text-ink hov:bg-peach">
                {d.name}
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6">
            {user ? (
              <>
                <p className="text-[14px] text-body">Hesaba daxil olmusunuz: <span className="font-semibold text-ink">{user.name}</span></p>
                <button
                  type="button"
                  onClick={() => {
                    void signOut()
                    setMenu(false)
                  }}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink/70 text-[14px] font-medium text-ink"
                >
                  <LogOut className="size-4" aria-hidden />
                  Çıxış
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <ButtonLink to="/giris" variant="outline">Giriş</ButtonLink>
                <ButtonLink to="/qeydiyyat">Qeydiyyat</ButtonLink>
              </div>
            )}
          </div>
        </nav>
      </Modal>
    </header>
  )
}
