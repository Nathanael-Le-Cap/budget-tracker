import { useState, useEffect, useCallback } from 'react';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import ExpenseChart from './components/ExpenseChart';
import { fetchTransactions, createTransaction, deleteTransaction } from './api';
import type { Transaction, NewTransaction } from './types';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Default filter: current month (e.g. "2026-03")
  const [selectedMonth, setSelectedMonth] = useState<string>(
    new Date().toISOString().slice(0, 7)
  );

  // Load transactions whenever the selected month changes
  const loadTransactions = useCallback(async () => {
    try {
      const data = await fetchTransactions(selectedMonth);
      setTransactions(data);
      setError(null);
    } catch {
      setError('Could not load transactions. Is the server running?');
    }
  }, [selectedMonth]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  async function handleAdd(newTransaction: NewTransaction) {
    // Let the error propagate to TransactionForm so it shows inline feedback
    const created = await createTransaction(newTransaction);
    // Append to the list only if the transaction belongs to the visible month
    if (created.date.startsWith(selectedMonth)) {
      setTransactions((prev) => [created, ...prev]);
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteTransaction(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError('Could not delete the transaction.');
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Budget Tracker</h1>
          {/* Month picker */}
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        {/* Error banner */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {/* Summary cards */}
        <SummaryCards transactions={transactions} />

        {/* Main two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <TransactionForm onAdd={handleAdd} />
            <ExpenseChart transactions={transactions} />
          </div>
          <TransactionList transactions={transactions} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
}
