const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount / 100)
}

export function parseCurrencyToCents(input: string): number {
  const normalized = input.trim()
  if (!normalized) return Number.NaN

  let decimalValue = normalized
  if (normalized.includes(',')) {
    decimalValue = normalized.replace(/\./g, '').replace(',', '.')
  }

  if (!/^-?\d+(?:\.\d{1,2})?$/.test(decimalValue)) return Number.NaN

  const [whole, fraction = ''] = decimalValue.split('.')
  const sign = whole.startsWith('-') ? -1 : 1
  const absoluteWhole = Math.abs(Number(whole))
  const cents = sign * (absoluteWhole * 100 + Number(fraction.padEnd(2, '0')))
  return Number.isSafeInteger(cents) ? cents : Number.NaN
}

export function reaisToCents(amount: number): number {
  if (!Number.isFinite(amount)) return Number.NaN
  const cents = Math.round(amount * 100)
  return Number.isSafeInteger(cents) ? cents : Number.NaN
}

export function centsToInput(cents: number): string {
  const sign = cents < 0 ? '-' : ''
  const absoluteCents = Math.abs(cents)
  const whole = Math.floor(absoluteCents / 100)
  const fraction = String(absoluteCents % 100).padStart(2, '0')
  return `${sign}${whole},${fraction}`
}