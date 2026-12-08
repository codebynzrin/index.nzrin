// One client for the Express API. The base URL comes from VITE_API_URL at
// build time and falls back to the local backend. Authentication is the
// httpOnly session cookie, so every request sends credentials.
const API_BASE = ((import.meta.env.VITE_API_URL as string | undefined) ?? 'http://127.0.0.1:4000').replace(/\/$/, '')

export type ApiResult<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> }

export class ApiError extends Error {
  status: number
  fieldErrors?: Record<string, string>
  constructor(status: number, message: string, fieldErrors?: Record<string, string>) {
    super(message)
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

const apiUrl = (path: string) => `${API_BASE}${path.startsWith('/api') ? path : `/api${path}`}`

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  headers.set('accept', 'application/json')
  if (init.body) headers.set('content-type', 'application/json')

  let res: Response
  try {
    res = await fetch(apiUrl(path), { ...init, headers, credentials: 'include' })
  } catch {
    throw new ApiError(0, 'Serverə qoşulmaq mümkün olmadı. API işləyir? (bun run server)')
  }

  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
  if (!res.ok) {
    throw new ApiError(
      res.status,
      typeof json.error === 'string' ? json.error : 'Gözlənilməz xəta baş verdi.',
      (json.fieldErrors as Record<string, string> | undefined) ?? undefined,
    )
  }
  return json as T
}

export const apiGet = <T>(path: string) => request<T>(path)
export const apiPost = <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(body) })
export const apiPatch = <T>(path: string, body?: unknown) =>
  request<T>(path, { method: 'PATCH', body: body === undefined ? undefined : JSON.stringify(body) })
export const apiDelete = <T>(path: string) => request<T>(path, { method: 'DELETE' })

/** POST JSON and normalise the response, for forms that show inline errors. */
export async function postJson<T = unknown>(url: string, body: unknown): Promise<ApiResult<T>> {
  try {
    return { ok: true, data: await apiPost<T>(url, body) }
  } catch (error) {
    if (error instanceof ApiError) {
      return { ok: false, error: error.message, fieldErrors: error.fieldErrors }
    }
    return { ok: false, error: 'Gözlənilməz xəta baş verdi. Yenidən cəhd edin.' }
  }
}
