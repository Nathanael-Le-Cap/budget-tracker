// Shared TypeScript types used across the app

export interface Transaction {
  id: number;
  amount: number;   // positive = income, negative = expense
  label: string;
  category: string;
  date: string;     // ISO format: "YYYY-MM-DD"
}

export type NewTransaction = Omit<Transaction, 'id'>;

export const CATEGORIES = [
  'Food',
  'Transport',
  'Entertainment',
  'Health',
  'Shopping',
  'Income',
  'Other',
] as const;

export type Category = (typeof CATEGORIES)[number];
