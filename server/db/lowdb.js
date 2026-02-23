// server/db/lowdb.js
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const file = join(__dirname, "db.json");
const adapter = new JSONFile(file);
const db = new Low(adapter, { users: [], expenses: [] }); // ✅ default data object

// Initialize the database
await db.read();
if (!db.data) {
  db.data = { users: [], expenses: [] };
  await db.write();
}

export default db;