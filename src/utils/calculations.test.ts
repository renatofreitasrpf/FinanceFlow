import { describe, expect, it } from 'vitest'
import type { Budget } from '../types/budget'
import type { SavingsGoal } from '../types/savingsGoal'
import type { Transaction } from '../types/transaction'
import {
  calculateAccountBalance,
  calculateBudgetProgress,
  calculateCategoryTotals,
  calculateSavingsGoalProgress,
  calculateTotals,
  filterTransactionsByMonth,
} from './calculations'

const transactions: Transaction[] = [
  { id: '1', name: 'Salario', category: 'Renda', date: '2026-11-22', account: 'Conta corrente', amount: 500000, type: 'income' },
  { id: '2', name: 'Mercado', category: 'Alimentacao', date: '2026-11-24', account: 'Conta corrente', amount: 30000, type: 'expense' },
  { id: '3', name: 'Luz', category: 'Moradia', date: '2026-11-20', account: 'Conta corrente', amount: 20000, type: 'expense' },
]

describe('calculateBudgetProgress', () => {
  const budget: Budget = {
    id: 'budget-1',
    category: 'Alimentacao',
    month: '2026-11',
    limit: 50000,
  }

  it('soma apenas despesas da categoria e do mes do orcamento', () => {
    const progress = calculateBudgetProgress(budget, [
      ...transactions,
      {
        id: '4',
        name: 'Compra fora do periodo',
        category: 'Alimentacao',
        date: '2026-10-24',
        account: 'Conta corrente',
        amount: 10000,
        type: 'expense',
      },
      {
        id: '5',
        name: 'Reembolso',
        category: 'Alimentacao',
        date: '2026-11-25',
        account: 'Conta corrente',
        amount: 90000,
        type: 'income',
      },
    ])

    expect(progress).toEqual({
      spent: 30000,
      limit: 50000,
      remaining: 20000,
      percentageUsed: 60,
      isExceeded: false,
    })
  })

  it('retorna percentual acima de 100 e saldo negativo quando excede o limite', () => {
    expect(calculateBudgetProgress({ ...budget, limit: 25000 }, transactions)).toEqual({
      spent: 30000,
      limit: 25000,
      remaining: -5000,
      percentageUsed: 120,
      isExceeded: true,
    })
  })

  it('retorna progresso zerado sem despesas correspondentes', () => {
    expect(calculateBudgetProgress(budget, [])).toEqual({
      spent: 0,
      limit: 50000,
      remaining: 50000,
      percentageUsed: 0,
      isExceeded: false,
    })
  })
})

describe('calculateSavingsGoalProgress', () => {
  const goal: SavingsGoal = {
    id: 'goal-1',
    name: 'Viagem',
    targetAmount: 100000,
    currentAmount: 30000,
    targetDate: '2027-05-01',
  }

  it('calcula o valor restante e o percentual acumulado', () => {
    expect(calculateSavingsGoalProgress(goal)).toEqual({
      remaining: 70000,
      percentageComplete: 30,
      progressPercentage: 30,
      isComplete: false,
    })
  })

  it('marca metas atingidas e limita a barra a 100 por cento', () => {
    expect(
      calculateSavingsGoalProgress({ ...goal, currentAmount: 120000 }),
    ).toEqual({
      remaining: 0,
      percentageComplete: 120,
      progressPercentage: 100,
      isComplete: true,
    })
  })

  it('evita divisao por zero para uma meta sem valor-alvo', () => {
    expect(
      calculateSavingsGoalProgress({ ...goal, targetAmount: 0 }),
    ).toEqual({
      remaining: 0,
      percentageComplete: 0,
      progressPercentage: 0,
      isComplete: false,
    })
  })
})

describe('calculateTotals', () => {
  it('separa receitas, despesas e calcula o saldo', () => {
    expect(calculateTotals(transactions)).toEqual({
      income: 500000,
      expenses: 50000,
      balance: 450000,
    })
  })

  it('retorna zero quando nao existem transacoes', () => {
    expect(calculateTotals([])).toEqual({
      income: 0,
      expenses: 0,
      balance: 0,
    })
  })
})

describe('calculateCategoryTotals', () => {
  it('agrupa transacoes por categoria e ordena pelo maior valor', () => {
    expect(calculateCategoryTotals(transactions)).toEqual([
      { name: 'Renda', count: 1, amount: 500000 },
      { name: 'Alimentacao', count: 1, amount: 30000 },
      { name: 'Moradia', count: 1, amount: 20000 },
    ])
  })
})

describe('filterTransactionsByMonth', () => {
  it('retorna todo o historico quando nenhum mes e selecionado', () => {
    expect(filterTransactionsByMonth(transactions, '')).toEqual(transactions)
  })

  it('retorna somente as transacoes do mes selecionado', () => {
    expect(filterTransactionsByMonth(transactions, '2026-11')).toEqual(transactions)
    expect(filterTransactionsByMonth(transactions, '2026-10')).toEqual([])
  })
})

describe('calculateAccountBalance', () => {
  it('soma receitas e subtrai despesas da conta selecionada', () => {
    expect(calculateAccountBalance('Conta corrente', transactions)).toBe(450000)
    expect(calculateAccountBalance('Conta inexistente', transactions)).toBe(0)
  })
})
