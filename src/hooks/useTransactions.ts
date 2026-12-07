import { useEffect, useState } from 'react'
import { initialTransactions } from '../data/transactions'
import { loadFromStorage, saveToStorage } from '../services/storage/localStorage'
import type { Transaction } from '../types/transaction'

const STORAGE_KEY = 'financeflow.transactions'

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const stored = loadFromStorage<unknown>(STORAGE_KEY, null)
    if (stored === null) return initialTransactions

    const migrationKey = `${STORAGE_KEY}.cents-v1`
    const alreadyMigrated = localStorage.getItem(migrationKey) === 'true'
    if (!Array.isArray(stored)) return initialTransactions

    return stored.map((item) => {
      const transaction = item as Transaction
      return alreadyMigrated
        ? transaction
        : { ...transaction, amount: Math.round(transaction.amount * 100) }
    })
  })

  useEffect(() => {
    saveToStorage(STORAGE_KEY, transactions)
    localStorage.setItem(`${STORAGE_KEY}.cents-v1`, 'true')
  }, [transactions])

  function addTransaction(transaction: Omit<Transaction, 'id'>) {
    setTransactions((current) => [
      { ...transaction, id: crypto.randomUUID() },
      ...current,
    ])
  }

  function updateTransaction(id: string, transaction: Omit<Transaction, 'id'>) {
    setTransactions((current) =>
      current.map((item) => (item.id === id ? { ...transaction, id } : item)),
    )
  }

  function deleteTransaction(id: string) {
    setTransactions((current) => current.filter((item) => item.id !== id))
  }

  return { transactions, addTransaction, updateTransaction, deleteTransaction }
}