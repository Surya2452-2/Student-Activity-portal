const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// 🔹 GET: All Students (Sorted by Newest First)
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (err) {
    console.error("❌ Error fetching students:", err.message);
    res.status(500).json({ error: "Server error while fetching students." });
  }
});

// 🔹 POST: Create a New Student
router.post("/", async (req, res) => {
  const { name, email, rollNo, activities } = req.body;

  // Basic validation
  if (!name || !email || !rollNo || !activities) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    // Check for existing email or roll number
    const exists = await Student.findOne({ $or: [{ email }, { rollNo }] });
    if (exists) {
      return res
        .status(409)
        .json({ error: "Email or Roll Number already exists." });
    }

    const student = new Student({ name, email, rollNo, activities });
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    console.error("❌ Add student failed:", err.message);
    res.status(500).json({ error: "Failed to add student." });
  }
});

// 🔹 GET: Student by ID
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found." });
    }
    res.status(200).json(student);
  } catch (err) {
    console.error("❌ Get student failed:", err.message);
    res.status(400).json({ error: "Invalid student ID." });
  }
});

// 🔹 PUT: Update Student
router.put("/:id", async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ error: "Student not found." });
    }

    res.status(200).json(updated);
  } catch (err) {
    console.error("❌ Update student failed:", err.message);
    res.status(400).json({ error: "Failed to update student." });
  }
});

// 🔹 DELETE: Remove Student
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found." });
    }

    res.status(200).json({ message: "Student deleted successfully." });
  } catch (err) {
    console.error("❌ Delete student failed:", err.message);
    res.status(400).json({ error: "Failed to delete student." });
  }
});

module.exports = router;
