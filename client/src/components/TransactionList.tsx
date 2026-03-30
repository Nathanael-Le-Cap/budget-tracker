import type { Transaction } from '../types';

interface Props {
  transactions: Transaction[];
  onDelete: (id: number) => void;
}

const fmt = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n);

// Displays all transactions in a table with a delete button on each row
export default function TransactionList({ transactions, onDelete }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center text-gray-400">
        No transactions yet. Add your first one!
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
          <tr>
            <th className="px-4 py-3 text-left">Date</th>
            <th className="px-4 py-3 text-left">Label</th>
            <th className="px-4 py-3 text-left">Category</th>
            <th className="px-4 py-3 text-right">Amount</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {transactions.map((t) => (
            <tr key={t.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{t.date}</td>
              <td className="px-4 py-3 text-gray-800">{t.label}</td>
              <td className="px-4 py-3">
                <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full text-xs">
                  {t.category}
                </span>
              </td>
              <td
                className={`px-4 py-3 text-right font-semibold ${
                  t.amount >= 0 ? 'text-green-600' : 'text-red-500'
                }`}
              >
                {t.amount >= 0 ? '+' : ''}
                {fmt(t.amount)}
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => onDelete(t.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors text-xs"
                  aria-label="Delete transaction"
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
