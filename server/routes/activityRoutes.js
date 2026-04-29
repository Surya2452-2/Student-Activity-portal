const express = require("express");
const router = express.Router();
const Activity = require("../models/Activity");

// 📥 POST - Add a new activity
router.post("/", async (req, res) => {
  const { name, date, description } = req.body;

  if (!name || !date || !description) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const activity = new Activity({ name, date, description });
    await activity.save();
    res.status(201).json(activity);
  } catch (err) {
    console.error("Error adding activity:", err.message);
    res.status(500).json({ error: "Failed to add activity." });
  }
});

// 📤 GET - Fetch all activities
router.get("/", async (req, res) => {
  try {
    const activities = await Activity.find().sort({ createdAt: -1 });
    res.json(activities);
  } catch (err) {
    console.error("Error fetching activities:", err.message);
    res.status(500).json({ error: "Failed to fetch activities." });
  }
});

// 📍 GET - Fetch activity by ID (optional)
router.get("/:id", async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) {
      return res.status(404).json({ error: "Activity not found." });
    }
    res.json(activity);
  } catch (err) {
    res.status(400).json({ error: "Invalid activity ID." });
  }
});

// ✏️ PUT - Update an activity (optional)
router.put("/:id", async (req, res) => {
  try {
    const updated = await Activity.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) {
      return res.status(404).json({ error: "Activity not found." });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Failed to update activity." });
  }
});

// ❌ DELETE - Delete an activity (optional)
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Activity.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Activity not found." });
    }
    res.json({ message: "Activity deleted successfully." });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete activity." });
  }
});

module.exports = router;
