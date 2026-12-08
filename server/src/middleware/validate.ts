import type { NextFunction, Request, Response } from 'express'
import mongoose from 'mongoose'
import { ZodError, type ZodTypeAny } from 'zod'

export class HttpError extends Error {
  status: number
  fieldErrors?: Record<string, string>
  constructor(status: number, message: string, fieldErrors?: Record<string, string>) {
    super(message)
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

function fieldErrorsOf(error: ZodError) {
  const out: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join('.') || 'form'
    if (!out[key]) out[key] = issue.message
  }
  return out
}

/** Validates req.body against a zod schema and replaces it with the parsed data. */
export function validate(schema: ZodTypeAny) {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body)
    if (!parsed.success) {
      return res.status(422).json({
        error: 'Zəhmət olmasa işarələnmiş xanaları yoxlayın.',
        fieldErrors: fieldErrorsOf(parsed.error),
      })
    }
    req.body = parsed.data
    return next()
  }
}

export function notFound(_req: Request, res: Response) {
  res.status(404).json({ error: 'API marşrutu tapılmadı.' })
}

/** Never leaks stack traces or Mongo internals to the client. */
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message, fieldErrors: err.fieldErrors })
  }
  if (err instanceof ZodError) {
    return res.status(422).json({ error: 'Məlumatlar düzgün deyil.', fieldErrors: fieldErrorsOf(err) })
  }
  if (err instanceof mongoose.Error.ValidationError) {
    const fieldErrors: Record<string, string> = {}
    for (const [key, value] of Object.entries(err.errors)) fieldErrors[key] = value.message
    return res.status(422).json({ error: 'Məlumatlar düzgün deyil.', fieldErrors })
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ error: 'Yanlış identifikator formatı.' })
  }
  if (typeof err === 'object' && err && (err as { code?: number }).code === 11000) {
    return res.status(409).json({ error: 'Bu e-poçt və ya slug artıq mövcuddur.' })
  }
  console.error('[api] gozlenilmeyen xeta:', err)
  return res.status(500).json({ error: 'Serverdə gözlənilməz xəta baş verdi.' })
}
