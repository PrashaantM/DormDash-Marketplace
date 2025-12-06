import { Router } from "express";
import fs from "fs";
import path from "path";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import type { UserType } from "../types/user_type";

const router = Router();
const DATA_FILE = path.join(__dirname, "../data/users_data.json");


// Load users from JSON
const loadUsers = (): Record<string, UserType & { passwordHash: string }> => {
  if (!fs.existsSync(DATA_FILE)) return {};
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
};

// Save users to JSON
const saveUsers = (users: Record<string, UserType & { passwordHash: string }>) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
};

// Register
router.post("/register", (req, res) => {
  const { username, email, password } = req.body;
  const users = loadUsers();
  if (users[username.toLowerCase()]) return res.status(400).json({ error: "Username exists" });

  const verificationToken = uuidv4();
  const passwordHash = bcrypt.hashSync(password, 10);
  const newUser: UserType & { passwordHash: string } = {
    username,
    email,
    passwordHash,
    isVerified: false,
    verificationToken,
    isAdmin: false,
    createdAt: new Date().toISOString(),
  };
  users[username.toLowerCase()] = newUser;
  saveUsers(users);

  res.json({
    message: "Account created successfully!",
    username: newUser.username,
    email: newUser.email,
    verificationToken,
    warning: "⚠️ Save your verification token! You must verify before login.",
  });
});

// Verify
router.post("/verify", (req, res) => {
  const { username, token } = req.body;
  const users = loadUsers();
  const user = users[username.toLowerCase()];
  if (!user) return res.status(404).json({ error: "User not found" });
  if (user.verificationToken === token) {
    user.isVerified = true;
    saveUsers(users);
    res.json({ message: "Email verified successfully!" });
  } else {
    res.status(400).json({ error: "Invalid verification token" });
  }
});

// Login
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const users = loadUsers();
  const user = users[username.toLowerCase()];
  if (!user) return res.status(404).json({ error: "User not found" });
  if (!user.isVerified) return res.status(400).json({ error: "User not verified" });
  if (!bcrypt.compareSync(password, user.passwordHash)) return res.status(400).json({ error: "Invalid password" });

  user.sessionToken = uuidv4();
  user.lastLogin = new Date().toISOString();
  saveUsers(users);

  res.json({ message: "Login successful!", sessionToken: user.sessionToken });
});

// Logout
router.post("/logout", (req, res) => {
  const { sessionToken } = req.body;
  const users = loadUsers();
  const user = Object.values(users).find((u) => u.sessionToken === sessionToken);
  if (!user) return res.status(400).json({ error: "Invalid session token" });
  delete user.sessionToken;
  saveUsers(users);
  res.json({ message: "Logout successful!" });
});

// Current user
router.get("/me", (req, res) => {
  const sessionToken = req.query.sessionToken as string;
  const users = loadUsers();
  const user = Object.values(users).find((u) => u.sessionToken === sessionToken);
  if (!user) return res.status(401).json({ error: "Invalid session token" });
  res.json({
    username: user.username,
    email: user.email,
    isVerified: user.isVerified,
    isAdmin: user.isAdmin,
    createdAt: user.createdAt,
    lastLogin: user.lastLogin,
  });
});

export default router;
