import type { Transaction } from '../types';

interface Props {
  transactions: Transaction[];
}

// Displays three cards: total income, total expenses, and net balance
export default function SummaryCards({ transactions }: Props) {
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income + expenses;

  const fmt = (n: number) =>
    new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-xl shadow p-4">
        <p className="text-sm text-gray-500">Income</p>
        <p className="text-2xl font-bold text-green-600">{fmt(income)}</p>
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <p className="text-sm text-gray-500">Expenses</p>
        <p className="text-2xl font-bold text-red-500">{fmt(expenses)}</p>
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <p className="text-sm text-gray-500">Balance</p>
        <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
          {fmt(balance)}
        </p>
      </div>
    </div>
  );
}
