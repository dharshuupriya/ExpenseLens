// server/routes/userRoutes.js
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../db/lowdb.js";

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  await db.read();
  const exists = db.data.users.find(u => u.email === email);
  if (exists) return res.status(400).json({ msg: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);
  const user = { id: Date.now().toString(), username, email, password: hashed };
  db.data.users.push(user);
  await db.write();
  res.status(201).json({ msg: "User registered" });
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  await db.read();
  const user = db.data.users.find(u => u.email === email);
  if (!user) return res.status(404).json({ msg: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ msg: "Invalid credentials" });

  // simple token (for dev). In prod use JWT secret
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || "devsecret", { expiresIn: "1d" });
  res.json({ token, username: user.username, email: user.email, id: user.id });
});

export default router;