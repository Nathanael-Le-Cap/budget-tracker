import Database from "better-sqlite3";
import path from "path";

// Store the database file next to the compiled code
const DB_PATH = path.join(__dirname, "..", "budget.db");

const db = new Database(DB_PATH);

// Create the transactions table if it doesn't exist yet
db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    amount    REAL    NOT NULL,
    label     TEXT    NOT NULL,
    category  TEXT    NOT NULL,
    date      TEXT    NOT NULL
  )
`);

export default db;
