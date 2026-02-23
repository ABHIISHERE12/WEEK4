const express = require("express");
const app = express();
app.use(express.json());

let currentUserRole = null;

// Login
app.post("/login", (req, res) => {
  const { role } = req.body;

  if (role !== "admin" && role !== "client") {
    return res.status(400).json({ message: "Invalid role" });
  }

  currentUserRole = role;
  res.json({ message: `${role} LoggedIn` });
});

// Dashboard
app.get("/dashboard", (req, res) => {
  if (!currentUserRole) {
    return res.status(401).json({ message: "Unauthorized. Please login." });
  }

  if (currentUserRole === "admin") {
    return res.json({ message: "Welcome Admin" });
  }

  if (currentUserRole === "client") {
    return res.json({ message: "Welcome Client" });
  }
});

// Logout
app.get("/logout", (req, res) => {
  currentUserRole = null;
  res.json({ message: "Logged out successfully" });
});

app.listen(3000);
