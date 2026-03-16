export function parseValor(text: string): number {
  if (!text) return 0
  const cleaned = text.replace(/[^\d.,\-]/g, '').replace(',', '.')
  return Number(cleaned) || 0
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatDate(data: string | null): string {
  if (!data) return '—'
  return data
}

export function parseDateDDMMYYYY(text: string | null): Date | null {
  if (!text) return null
  const [dd, mm, yyyy] = text.split('/')
  if (!dd || !mm || !yyyy) return null
  const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd))
  return isNaN(d.getTime()) ? null : d
}

export function toISODate(ddmmyyyy: string | null): string {
  if (!ddmmyyyy) return ''
  const [dd, mm, yyyy] = ddmmyyyy.split('/')
  if (!dd || !mm || !yyyy) return ''
  return `${yyyy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`
}

export function toDateString(isoDate: string): string {
  if (!isoDate) return ''
  const [yyyy, mm, dd] = isoDate.split('-')
  if (!dd || !mm || !yyyy) return ''
  return `${dd}/${mm}/${yyyy}`
}
