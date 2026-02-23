// server/routes/expenseRoutes.js
import express from "express";
import db from "../db/lowdb.js";

const router = express.Router();

// ✅ Get all expenses for a user
router.get("/:userId", async (req, res) => {
  await db.read();
  const expenses = db.data.expenses.filter((e) => e.userId === req.params.userId);
  res.json(expenses);
});

// ✅ Add new expense
router.post("/", async (req, res) => {
  const { userId, category, description, amount, date } = req.body;
  await db.read();
  const exp = {
    id: Date.now().toString(),
    userId,
    category,
    description,
    amount,
    date: date || new Date().toISOString(),
  };
  db.data.expenses.push(exp);
  await db.write();
  res.status(201).json(exp);
});

// ✅ Delete expense
router.delete("/:id", async (req, res) => {
  await db.read();
  db.data.expenses = db.data.expenses.filter((e) => e.id !== req.params.id);
  await db.write();
  res.json({ msg: "Expense deleted successfully" });
});

export default router;