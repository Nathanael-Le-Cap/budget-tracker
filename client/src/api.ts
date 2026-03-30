// All HTTP calls to the backend are centralised here
import type { Transaction, NewTransaction } from './types';

// In dev, Vite proxies /api → localhost:3001
// In production, VITE_API_URL must point to the Render backend URL
const BASE = import.meta.env.VITE_API_URL ?? '';

export async function fetchTransactions(month?: string): Promise<Transaction[]> {
  const url = month ? `${BASE}/api/transactions?month=${month}` : `${BASE}/api/transactions`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch transactions');
  return res.json();
}

export async function createTransaction(data: NewTransaction): Promise<Transaction> {
  const res = await fetch(`${BASE}/api/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create transaction');
  return res.json();
}

export async function deleteTransaction(id: number): Promise<void> {
  const res = await fetch(`${BASE}/api/transactions/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete transaction');
}

export async function fetchSummary(month?: string): Promise<{ category: string; total: number }[]> {
  const url = month ? `${BASE}/api/transactions/summary?month=${month}` : `${BASE}/api/transactions/summary`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch summary');
  return res.json();
}
