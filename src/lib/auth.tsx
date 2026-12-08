import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { ApiError, apiDelete, apiGet, apiPost } from './api'

export type Role = 'customer' | 'admin'
export type FavoriteType = 'destination' | 'hotel'
export type Favorite = { type: FavoriteType; slug: string }
export type User = {
  id: string
  name: string
  email: string
  phone: string
  role: Role
  favorites: Favorite[]
  createdAt?: string
}
export type AuthResult = { ok: true } | { ok: false; error?: string; fieldErrors?: Record<string, string> }

type Auth = {
  user: User | null
  ready: boolean
  signUp: (input: { name: string; email: string; phone: string; password: string; passwordConfirm: string }) => Promise<AuthResult>
  signIn: (input: { email: string; password: string }) => Promise<AuthResult>
  signOut: () => Promise<void>
  refresh: () => Promise<void>
  toggleFavorite: (type: FavoriteType, slug: string) => Promise<AuthResult>
}

const Ctx = createContext<Auth | null>(null)

/**
 * The session lives in an httpOnly cookie created by Express. The browser
 * never sees a token; `GET /api/auth/me` restores the user after a reload.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)

  const refresh = useCallback(async () => {
    try {
      const { user: me } = await apiGet<{ user: User }>('/api/auth/me')
      setUser(me)
    } catch (error) {
      if (error instanceof ApiError && (error.status === 401 || error.status === 403)) setUser(null)
    }
  }, [])

  useEffect(() => {
    // Older builds kept a JWT and user snapshot in localStorage. Sessions now
    // live in an httpOnly cookie, so remove those leftovers.
    try {
      localStorage.removeItem('yelpkamp.token')
      localStorage.removeItem('yelpkamp.user.v1')
    } catch {
      /* storage can be blocked */
    }
    void refresh().finally(() => setReady(true))
  }, [refresh])

  const signUp = useCallback<Auth['signUp']>(async (input) => {
    try {
      const res = await apiPost<{ user: User }>('/api/auth/register', input)
      setUser(res.user)
      return { ok: true }
    } catch (error) {
      if (error instanceof ApiError) return { ok: false, error: error.message, fieldErrors: error.fieldErrors }
      return { ok: false, error: 'Qeydiyyat alınmadı. Yenidən cəhd edin.' }
    }
  }, [])

  const signIn = useCallback<Auth['signIn']>(async (input) => {
    try {
      const res = await apiPost<{ user: User }>('/api/auth/login', input)
      setUser(res.user)
      return { ok: true }
    } catch (error) {
      if (error instanceof ApiError) return { ok: false, error: error.message, fieldErrors: error.fieldErrors }
      return { ok: false, error: 'Giriş alınmadı. Yenidən cəhd edin.' }
    }
  }, [])

  const signOut = useCallback(async () => {
    setUser(null)
    try {
      await apiPost('/api/auth/logout', {})
    } catch {
      /* the local state is already signed out */
    }
  }, [])

  const toggleFavorite = useCallback<Auth['toggleFavorite']>(async (type, slug) => {
    if (!user) return { ok: false, error: 'Sevimlilər üçün hesabınıza daxil olun.' }
    const active = user.favorites.some((favorite) => favorite.type === type && favorite.slug === slug)
    try {
      const res = active
        ? await apiDelete<{ favorites: Favorite[] }>(`/api/account/favorites/${type}/${slug}`)
        : await apiPost<{ favorites: Favorite[] }>('/api/account/favorites', { type, slug })
      setUser((current) => (current ? { ...current, favorites: res.favorites } : current))
      return { ok: true }
    } catch (error) {
      if (error instanceof ApiError) return { ok: false, error: error.message }
      return { ok: false, error: 'Sevimli yenilənmədi.' }
    }
  }, [user])

  const value = useMemo<Auth>(() => ({ user, ready, signUp, signIn, signOut, refresh, toggleFavorite }), [user, ready, signUp, signIn, signOut, refresh, toggleFavorite])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
