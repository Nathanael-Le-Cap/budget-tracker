import express from "express";
import cors from "cors";
import transactionsRouter from "./routes/transactions";

const app = express();
const PORT = process.env.PORT || 3002;

// ─── Middleware ────────────────────────────────────────────────────────────────

// Allow requests from the React dev server (and Vercel in production)
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
}));

// Parse incoming JSON bodies
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────

app.use("/api/transactions", transactionsRouter);

// Health check — useful to verify the server is up on Render
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// ─── Start ────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
