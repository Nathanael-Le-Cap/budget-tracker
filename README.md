# Budget Tracker

A full-stack personal finance tracker built with React, Node.js, and SQLite.

> Track income and expenses, filter by month, and visualise your spending with a pie chart.

## Features

- Add income and expense transactions with label, category, and date
- Filter transactions by month
- Summary cards: total income, total expenses, net balance
- Pie chart of expenses by category
- Delete any transaction

## Tech Stack

| Layer    | Tech                              |
|----------|-----------------------------------|
| Frontend | React 18 + Vite + TypeScript      |
| Styling  | Tailwind CSS                      |
| Charts   | Recharts                          |
| Backend  | Node.js + Express + TypeScript    |
| Database | SQLite (`better-sqlite3`)         |
| Deploy   | Vercel (frontend) + Render (backend) |

## Getting Started (local)

### Prerequisites

- Node.js 18+

### 1 — Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/budget-tracker.git
cd budget-tracker
```

### 2 — Install all dependencies

```bash
npm run install:all
```

### 3 — Copy the environment files

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### 4 — Start everything at once

```bash
npm run dev
```

Both servers start in the same terminal window with colour-coded output.
Open [http://localhost:5173](http://localhost:5173) in your browser.

<details>
<summary>Manual start (alternative)</summary>

```bash
# Terminal 1
cd server && npm run dev    # → http://localhost:3001

# Terminal 2
cd client && npm run dev    # → http://localhost:5173
```
</details>

## API Reference

| Method | Route                            | Description                       |
|--------|----------------------------------|-----------------------------------|
| GET    | `/api/transactions`              | List all transactions             |
| GET    | `/api/transactions?month=YYYY-MM`| Filter by month                   |
| POST   | `/api/transactions`              | Create a transaction              |
| DELETE | `/api/transactions/:id`          | Delete a transaction              |
| GET    | `/api/transactions/summary`      | Totals grouped by category        |

### Transaction shape

```json
{
  "id": 1,
  "amount": -42.5,
  "label": "Groceries",
  "category": "Food",
  "date": "2026-03-30"
}
```

> Positive `amount` = income, negative = expense.

## Deployment

### Backend → Render

1. Push your code to GitHub
2. Create a **Web Service** on [render.com](https://render.com)
3. Root directory: `server`
4. Build command: `npm install && npm run build`
5. Start command: `node dist/index.js`
6. Add environment variable: `CLIENT_URL=https://your-app.vercel.app`

### Frontend → Vercel

1. Import the repo on [vercel.com](https://vercel.com)
2. Root directory: `client`
3. Add environment variable: `VITE_API_URL=https://your-api.onrender.com`

## Project Structure

```
budget-tracker/
├── client/                  # React frontend
│   └── src/
│       ├── components/
│       │   ├── TransactionForm.tsx
│       │   ├── TransactionList.tsx
│       │   ├── SummaryCards.tsx
│       │   └── ExpenseChart.tsx
│       ├── api.ts           # HTTP calls to the backend
│       ├── types.ts         # Shared TypeScript types
│       └── App.tsx
└── server/                  # Express backend
    └── src/
        ├── db.ts            # SQLite connection + schema
        ├── routes/
        │   └── transactions.ts
        └── index.ts
```
