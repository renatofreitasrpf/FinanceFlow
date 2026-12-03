import { describe, expect, it } from 'vitest'
import type { Transaction } from '../types/transaction'
import { matchesSearch } from './filters'

const transaction: Transaction = {
  id: '1',
  name: 'Mercado',
  category: 'Alimentacao',
  date: '2026-11-24',
  account: 'Conta corrente',
  amount: 300,
  type: 'expense',
}

describe('matchesSearch', () => {
  it('aceita qualquer transacao quando o termo esta vazio', () => {
    expect(matchesSearch(transaction, '')).toBe(true)
    expect(matchesSearch(transaction, '   ')).toBe(true)
  })

  it('compara sem diferenciar maiusculas de minusculas', () => {
    expect(matchesSearch(transaction, 'MERCADO')).toBe(true)
    expect(matchesSearch(transaction, 'mercado')).toBe(true)
  })

  it('encontra o termo no meio do nome', () => {
    expect(matchesSearch(transaction, 'erca')).toBe(true)
  })

  it('ignora espacos nas extremidades do termo', () => {
    expect(matchesSearch(transaction, '  mercado  ')).toBe(true)
  })

  it('rejeita quando o nome nao contem o termo', () => {
    expect(matchesSearch(transaction, 'farmacia')).toBe(false)
  })
})
