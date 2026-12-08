/** Prices are shown in Azerbaijani manats. */
export const money = (n: number) => `${n.toLocaleString('az-AZ')} ₼`

const AZ_MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avqust',
  'sentyabr',
  'oktyabr',
  'noyabr',
  'dekabr',
]

/** ISO date (YYYY-MM-DD) as "12 oktyabr 2026" or "oktyabr 2026". */
export function formatDate(date: string, style: 'long' | 'month' = 'long') {
  const d = new Date(`${date}T00:00:00Z`)
  const month = AZ_MONTHS[d.getUTCMonth()]
  return style === 'month' ? `${month} ${d.getUTCFullYear()}` : `${d.getUTCDate()} ${month} ${d.getUTCFullYear()}`
}

export const nights = (n: number) => `${n} gecə`
export const days = (n: number) => (n === 1 ? '1 gün' : `${n} gün`)
