import type { Transaction } from '../types/transaction'

export function matchesSearch(transaction: Transaction, term: string) {
  const normalized = term.trim().toLowerCase()
  if (!normalized) return true

  return transaction.name.toLowerCase().includes(normalized)
}
