const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// 📦 Static Data
let users = [
  { id: 1, name: "Alice", age: 21 },
  { id: 2, name: "Bob", age: 22 },
];

// 🔹 Logging Middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next(); // move to next middleware/route
};

// 🔹 Validation Middleware
const validateUser = (req, res, next) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: "Name and age are required" });
  }

  next();
};

app.use(logger);

// GET All
app.get("/users", (req, res) => {
  res.json(users);
});

// POST with validation middleware
app.post("/users", validateUser, (req, res) => {
  const { name, age } = req.body;

  const newUser = {
    id: users.length + 1,
    name,
    age,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
