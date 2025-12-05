import express from "express";
import fs from "fs";
import path from "path";
import type { User } from "../types/user_type";

const router = express.Router();
const usersFile = path.join(__dirname, "../data/users_data.json");

// Helper: read JSON file
const readUsers = (): User[] => {
  const data = fs.readFileSync(usersFile, "utf-8");
  return JSON.parse(data);
};

// Helper: write JSON file
const writeUsers = (users: User[]) => {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
};

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const users = readUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) return res.status(401).json({ success: false, message: "Invalid credentials" });
  if (!user.verified) return res.status(403).json({ success: false, message: "Account not verified" });

  res.json({ success: true, user: { id: user.id, name: user.name, email: user.email } });
});

// POST /api/auth/signup
router.post("/signup", (req, res) => {
  const { name, email, password } = req.body;
  const users = readUsers();
  const exists = users.find(u => u.email === email);
  if (exists) return res.status(400).json({ success: false, message: "Email already exists" });

  const newUser: User = {
    id: users.length + 1,
    name,
    email,
    password,
    verified: true // auto-verified for now
  };

  users.push(newUser);
  writeUsers(users);

  res.json({ success: true, user: { id: newUser.id, name: newUser.name, email: newUser.email } });
});

export default router;
