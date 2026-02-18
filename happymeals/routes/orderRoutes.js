const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// Create Order (Checkout)
router.post("/create", async (req, res) => {
  try {
    const { items, totalAmount, customerName, address } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const newOrder = new Order({
      items,
      totalAmount,
      customerName,
      address
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order saved to database successfully!"
    });

  } catch (error) {
    console.error("Order Error:", error);
    res.status(500).json({
      message: "Failed to save order"
    });
  }
});

// Get all orders (Admin)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});

module.exports = router;
