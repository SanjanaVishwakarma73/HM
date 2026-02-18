const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

// Submit feedback (Contact Form)
router.post("/submit", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newFeedback = new Feedback({
      name,
      email,
      message
    });

    await newFeedback.save();

    res.status(201).json({
      message: "Feedback saved successfully!"
    });

  } catch (error) {
    console.error("Feedback Error:", error);
    res.status(500).json({
      message: "Server error while saving feedback"
    });
  }
});

// Get all feedback (Admin use)
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ submittedAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Error fetching feedback" });
  }
});

module.exports = router;
