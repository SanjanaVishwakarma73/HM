const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection (Fixed - No duplicate mongoose)
mongoose.connect("mongodb://127.0.0.1:27017/happymeals")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

// Import Routes (IMPORTANT: Before app.listen)
const orderRoutes = require("./routes/orderRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

// Use API Routes
app.use("/api/orders", orderRoutes);
app.use("/api/feedback", feedbackRoutes);

// Sample Meals Data (Temporary DB)
const meals = [
  { id: 1, name: "Burger", price: 120 },
  { id: 2, name: "Pizza", price: 250 },
  { id: 3, name: "Pasta", price: 180 },
  { id: 4, name: "Sandwich", price: 100 }
];

// API: Get Meals
app.get("/api/meals", (req, res) => {
  res.json(meals);
});

// (Optional) Legacy Order API - can remove later
app.post("/api/order", (req, res) => {
  const { name, meal } = req.body;
  console.log(`Order received from ${name} for ${meal}`);
  res.json({ message: "Order placed successfully!" });
});

// Page Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/menu", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "menu.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "contact.html"));
});

app.get("/cart", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "cart.html"));
});

app.get("/success", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "success.html"));
});

app.get("/quiz", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "quiz.html"));
});

// Start Server (ALWAYS LAST)
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
