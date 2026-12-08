// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s-]{7,20}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const int = (v: unknown) => (typeof v === 'number' && Number.isInteger(v) ? v : Number.NaN)

export function validateEnquiry(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (str(input.name).length < 2) errors.name = 'Adınızı daxil edin.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Düzgün e-poçt ünvanı daxil edin.'
  const phone = str(input.phone)
  if (phone && !PHONE.test(phone)) errors.phone = 'Düzgün telefon nömrəsi daxil edin.'
  if (!str(input.topic)) errors.topic = 'Mesajınızın mövzusunu seçin.'
  const travellers = int(input.travellers)
  if (input.travellers !== undefined && input.travellers !== null && !(travellers >= 1 && travellers <= 40))
    errors.travellers = '1 ilə 40 arasında səyahətçi sayı daxil edin.'
  const message = str(input.message)
  if (message.length < 10) errors.message = 'Bir az daha ətraflı yazın (ən azı 10 simvol).'
  else if (message.length > 2000) errors.message = 'Mesajı 2 000 simvoldan qısa saxlayın.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Düzgün e-poçt ünvanı daxil edin.' }
}
