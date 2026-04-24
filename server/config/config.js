import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const db = new Database(path.join(__dirname, "../data/inpressionDb.db"), {
  verbose: console.log("Database connection established"),
});
db.pragma("journal_mode = WAL");

export default db;
