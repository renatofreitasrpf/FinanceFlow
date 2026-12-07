import { describe, expect, it } from 'vitest'
import {
  centsToInput,
  formatCurrency,
  parseCurrencyToCents,
  reaisToCents,
} from './currency'

describe('currency cents utilities', () => {
  it('converte entradas brasileiras para centavos inteiros', () => {
    expect(parseCurrencyToCents('286,40')).toBe(28640)
    expect(parseCurrencyToCents('1.234,56')).toBe(123456)
    expect(parseCurrencyToCents('39.90')).toBe(3990)
  })

  it('formata e converte valores de volta para o campo', () => {
    expect(formatCurrency(28640)).toContain('286,40')
    expect(centsToInput(28640)).toBe('286,40')
  })

  it('migra valores em reais sem preservar erros de ponto flutuante', () => {
    expect(reaisToCents(286.4)).toBe(28640)
    expect(reaisToCents(39.9)).toBe(3990)
  })
})
