import type { Transaction } from '../types/transaction'

export const initialTransactions: Transaction[] = [
  { id: '1', name: 'Mercado Verde', category: 'Alimentacao', date: '2026-11-24', account: 'Conta corrente', amount: 28640, type: 'expense' },
  { id: '2', name: 'Salario', category: 'Renda', date: '2026-11-22', account: 'Conta corrente', amount: 550000, type: 'income' },
  { id: '3', name: 'Conta de luz', category: 'Moradia', date: '2026-11-20', account: 'Conta corrente', amount: 18472, type: 'expense' },
  { id: '4', name: 'Netflix', category: 'Entretenimento', date: '2026-11-18', account: 'Cartao', amount: 3990, type: 'expense' },
  { id: '5', name: 'Freelance', category: 'Renda', date: '2026-11-15', account: 'Conta corrente', amount: 120000, type: 'income' },
]