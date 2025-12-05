const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "users_data.json");

// Helper function to read users
const readUsers = () => {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE);
  return JSON.parse(data);
};

// Helper function to write users
const writeUsers = (users) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
};

// Login endpoint
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const users = readUsers();
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    return res.json({ success: true, user: { name: user.name, email: user.email } });
  } else {
    return res.json({ success: false, message: "Invalid email or password" });
  }
});

// Signup endpoint
app.post("/api/auth/signup", (req, res) => {
  const { name, email, password } = req.body;
  const users = readUsers();

  if (users.some((u) => u.email === email)) {
    return res.json({ success: false, message: "Email already exists" });
  }

  const newUser = { name, email, password };
  users.push(newUser);
  writeUsers(users);

  return res.json({ success: true, user: { name, email } });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
