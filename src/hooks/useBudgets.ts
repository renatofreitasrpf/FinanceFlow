import { useEffect, useState } from 'react'
import { initialBudgets } from '../data/budgets'
import {
  loadFromStorage,
  saveToStorage,
} from '../services/storage/localStorage'
import type { Budget } from '../types/budget'

const STORAGE_KEY = 'financeflow.budgets'

export function useBudgets() {
  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const stored = loadFromStorage<unknown>(STORAGE_KEY, null)
    if (stored === null) return initialBudgets

    const migrationKey = `${STORAGE_KEY}.cents-v1`
    const alreadyMigrated = localStorage.getItem(migrationKey) === 'true'
    if (!Array.isArray(stored)) return initialBudgets

    return stored.map((item) => {
      const budget = item as Budget
      return alreadyMigrated
        ? budget
        : { ...budget, limit: Math.round(budget.limit * 100) }
    })
  })

  useEffect(() => {
    saveToStorage(STORAGE_KEY, budgets)
    localStorage.setItem(`${STORAGE_KEY}.cents-v1`, 'true')
  }, [budgets])

  function addBudget(budget: Omit<Budget, 'id'>) {
    setBudgets((current) => [
      ...current,
      { ...budget, id: crypto.randomUUID() },
    ])
  }

  function updateBudget(id: string, budget: Omit<Budget, 'id'>) {
    setBudgets((current) =>
      current.map((item) => (item.id === id ? { ...budget, id } : item)),
    )
  }

  function deleteBudget(id: string) {
    setBudgets((current) => current.filter((budget) => budget.id !== id))
  }

  return { budgets, addBudget, updateBudget, deleteBudget }
}
