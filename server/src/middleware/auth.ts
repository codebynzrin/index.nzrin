import type { NextFunction, Request, Response } from 'express'

import { User } from '../models'

export type Role = 'customer' | 'admin'
export type FavoriteType = 'destination' | 'hotel'
export type Favorite = { type: FavoriteType; slug: string }
export type AuthUser = {
  id: string
  name: string
  email: string
  phone: string
  role: Role
  favorites: Favorite[]
  createdAt?: string
}
export type AuthedRequest = Request & { user: AuthUser }

type PopulatedUser = {
  _id: unknown
  name: string
  email: string
  phone: string
  role: string
  favorites?: { type: string; slug: string }[]
  createdAt?: Date
}

export function publicUser(user: PopulatedUser): AuthUser {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role as Role,
    favorites: (user.favorites ?? []).map((favorite) => ({ type: favorite.type as FavoriteType, slug: favorite.slug })),
    createdAt: user.createdAt?.toISOString(),
  }
}

/** Loads the session user from MongoDB so profile/role changes apply immediately. */
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const userId = req.session?.userId
  if (!userId) return res.status(401).json({ error: 'Bu əməliyyat üçün giriş tələb olunur.' })

  try {
    const user = await User.findById(userId)
    if (!user) {
      req.session?.destroy(() => undefined)
      return res.status(401).json({ error: 'Sessiya etibarsızdır. Yenidən daxil olun.' })
    }
    ;(req as AuthedRequest).user = publicUser(user)
    return next()
  } catch {
    return res.status(401).json({ error: 'Sessiya yoxlanıla bilmədi. Yenidən daxil olun.' })
  }
}

export function requireRole(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as AuthedRequest).user
    if (!user) return res.status(401).json({ error: 'Giriş tələb olunur.' })
    if (!roles.includes(user.role)) return res.status(403).json({ error: 'Bu əməliyyat üçün icazəniz yoxdur.' })
    return next()
  }
}
