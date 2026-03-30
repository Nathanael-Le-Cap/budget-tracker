import { Router, Request, Response } from "express";
import db from "../db";

const router = Router();

// ─── Types ────────────────────────────────────────────────────────────────────

interface Transaction {
  id: number;
  amount: number;
  label: string;
  category: string;
  date: string;
}

// ─── GET /api/transactions ─────────────────────────────────────────────────────
// Returns all transactions. Optional query param ?month=YYYY-MM to filter by month.
router.get("/", (req: Request, res: Response) => {
  const { month } = req.query;

  let rows: Transaction[];

  if (month && typeof month === "string") {
    // Filter by month prefix (e.g. "2026-03")
    rows = db
      .prepare(
        "SELECT * FROM transactions WHERE date LIKE ? ORDER BY date DESC"
      )
      .all(`${month}%`) as Transaction[];
  } else {
    rows = db
      .prepare("SELECT * FROM transactions ORDER BY date DESC")
      .all() as Transaction[];
  }

  res.json(rows);
});

// ─── POST /api/transactions ───────────────────────────────────────────────────
// Creates a new transaction. Body: { amount, label, category, date }
router.post("/", (req: Request, res: Response) => {
  const { amount, label, category, date } = req.body as Partial<Transaction>;

  if (!amount || !label || !category || !date) {
    res.status(400).json({ error: "All fields are required: amount, label, category, date" });
    return;
  }

  const result = db
    .prepare(
      "INSERT INTO transactions (amount, label, category, date) VALUES (?, ?, ?, ?)"
    )
    .run(amount, label, category, date);

  const newTransaction = db
    .prepare("SELECT * FROM transactions WHERE id = ?")
    .get(result.lastInsertRowid) as Transaction;

  res.status(201).json(newTransaction);
});

// ─── DELETE /api/transactions/:id ─────────────────────────────────────────────
// Deletes a transaction by id.
router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const existing = db
    .prepare("SELECT * FROM transactions WHERE id = ?")
    .get(id);

  if (!existing) {
    res.status(404).json({ error: "Transaction not found" });
    return;
  }

  db.prepare("DELETE FROM transactions WHERE id = ?").run(id);
  res.status(204).send();
});

// ─── GET /api/transactions/summary ────────────────────────────────────────────
// Returns totals grouped by category. Optional query param ?month=YYYY-MM.
router.get("/summary", (req: Request, res: Response) => {
  const { month } = req.query;

  let rows: { category: string; total: number }[];

  if (month && typeof month === "string") {
    rows = db
      .prepare(
        `SELECT category, SUM(amount) as total
         FROM transactions
         WHERE date LIKE ?
         GROUP BY category`
      )
      .all(`${month}%`) as { category: string; total: number }[];
  } else {
    rows = db
      .prepare(
        `SELECT category, SUM(amount) as total
         FROM transactions
         GROUP BY category`
      )
      .all() as { category: string; total: number }[];
  }

  res.json(rows);
});

export default router;
