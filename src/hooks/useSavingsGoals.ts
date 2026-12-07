import { useEffect, useState } from 'react'
import { initialSavingsGoals } from '../data/savingsGoals'
import {
  loadFromStorage,
  saveToStorage,
} from '../services/storage/localStorage'
import type { SavingsGoal } from '../types/savingsGoal'

const STORAGE_KEY = 'financeflow.savingsGoals'

export function useSavingsGoals() {
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(() => {
    const stored = loadFromStorage<unknown>(STORAGE_KEY, null)
    if (stored === null) return initialSavingsGoals

    const migrationKey = `${STORAGE_KEY}.cents-v1`
    const alreadyMigrated = localStorage.getItem(migrationKey) === 'true'
    if (!Array.isArray(stored)) return initialSavingsGoals

    return stored.map((item) => {
      const goal = item as SavingsGoal
      return alreadyMigrated
        ? goal
        : {
            ...goal,
            targetAmount: Math.round(goal.targetAmount * 100),
            currentAmount: Math.round(goal.currentAmount * 100),
          }
    })
  })

  useEffect(() => {
    saveToStorage(STORAGE_KEY, savingsGoals)
    localStorage.setItem(`${STORAGE_KEY}.cents-v1`, 'true')
  }, [savingsGoals])

  function addSavingsGoal(goal: Omit<SavingsGoal, 'id'>) {
    setSavingsGoals((current) => [
      ...current,
      { ...goal, id: crypto.randomUUID() },
    ])
  }

  function updateSavingsGoal(id: string, goal: Omit<SavingsGoal, 'id'>) {
    setSavingsGoals((current) =>
      current.map((item) => (item.id === id ? { ...goal, id } : item)),
    )
  }

  function deleteSavingsGoal(id: string) {
    setSavingsGoals((current) => current.filter((goal) => goal.id !== id))
  }

  return {
    savingsGoals,
    addSavingsGoal,
    updateSavingsGoal,
    deleteSavingsGoal,
  }
}
