import { useState } from 'react';
import { CATEGORIES } from '../types';
import type { NewTransaction } from '../types';

interface Props {
  // Returns a Promise so the form can react to success or failure
  onAdd: (transaction: NewTransaction) => Promise<void>;
}

// Form to add a new income or expense transaction
export default function TransactionForm({ onAdd }: Props) {
  const today = new Date().toISOString().split('T')[0];

  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [date, setDate] = useState(today);
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const numericAmount = parseFloat(amount);
    if (!label.trim() || isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please fill in all fields with valid values.');
      return;
    }

    setLoading(true);
    try {
      // Expenses are stored as negative numbers, income as positive
      await onAdd({
        label,
        amount: type === 'expense' ? -numericAmount : numericAmount,
        category,
        date,
      });
      // Reset the form only on success
      setLabel('');
      setAmount('');
      setDate(today);
    } catch {
      setError('Could not save the transaction. Is the server running?');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-4 space-y-3">
      <h2 className="text-lg font-semibold text-gray-700">Add a transaction</h2>

      {/* Income / Expense toggle */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setType('expense')}
          className={`flex-1 py-1 rounded-lg text-sm font-medium border transition-colors ${
            type === 'expense'
              ? 'bg-red-100 border-red-400 text-red-700'
              : 'border-gray-200 text-gray-500 hover:bg-gray-50'
          }`}
        >
          Expense
        </button>
        <button
          type="button"
          onClick={() => setType('income')}
          className={`flex-1 py-1 rounded-lg text-sm font-medium border transition-colors ${
            type === 'income'
              ? 'bg-green-100 border-green-400 text-green-700'
              : 'border-gray-200 text-gray-500 hover:bg-gray-50'
          }`}
        >
          Income
        </button>
      </div>

      <input
        type="text"
        placeholder="Label (e.g. Groceries)"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        required
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />

      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Amount (€)"
          value={amount}
          min="0.01"
          step="0.01"
          onChange={(e) => setAmount(e.target.value)}
          required
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />

      {/* Inline error message */}
      {error && (
        <p className="text-red-600 text-xs">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white rounded-lg py-2 text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Saving...' : 'Add'}
      </button>
    </form>
  );
}
