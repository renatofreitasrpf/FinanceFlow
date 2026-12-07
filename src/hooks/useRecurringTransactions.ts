import { useEffect, useState } from 'react'
import { initialRecurringTransactions } from '../data/recurringTransactions'
import {
  loadFromStorage,
  saveToStorage,
} from '../services/storage/localStorage'
import type { RecurringTransaction } from '../types/recurringTransaction'

const STORAGE_KEY = 'financeflow.recurringTransactions'

export function useRecurringTransactions() {
  const [recurringTransactions, setRecurringTransactions] = useState<
    RecurringTransaction[]
  >(() => {
    const stored = loadFromStorage<unknown>(STORAGE_KEY, null)
    if (stored === null) return initialRecurringTransactions

    const migrationKey = `${STORAGE_KEY}.cents-v1`
    const alreadyMigrated = localStorage.getItem(migrationKey) === 'true'
    if (!Array.isArray(stored)) return initialRecurringTransactions

    return stored.map((item) => {
      const transaction = item as RecurringTransaction
      return alreadyMigrated
        ? transaction
        : { ...transaction, amount: Math.round(transaction.amount * 100) }
    })
  })

  useEffect(() => {
    saveToStorage(STORAGE_KEY, recurringTransactions)
    localStorage.setItem(`${STORAGE_KEY}.cents-v1`, 'true')
  }, [recurringTransactions])

  function addRecurringTransaction(
    transaction: Omit<RecurringTransaction, 'id'>,
  ): string {
    const recurringTransaction = {
      ...transaction,
      id: crypto.randomUUID(),
    }

    setRecurringTransactions((current) => [...current, recurringTransaction])

    return recurringTransaction.id
  }

  return { recurringTransactions, addRecurringTransaction }
}
