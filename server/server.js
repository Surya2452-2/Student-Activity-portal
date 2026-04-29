require("dotenv").config(); // Load .env variables

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// 🔗 Route imports
const authRoutes = require("./routes/auth");
const studentRoutes = require("./routes/studentRoutes");
const activityRoutes = require("./routes/activityRoutes");

const app = express();

// 🔧 Middleware
app.use(cors());
app.use(express.json());

// ✅ Health Check
app.get("/", (req, res) => {
  res.send("✅ Server is up and running!");
});

// 🚏 API Routes
app.use("/api/auth", authRoutes); // 🔐 Authentication
app.use("/api/enroll", studentRoutes); // 🎓 Student Enrollment
app.use("/api/activities", activityRoutes); // 🎯 Activities

// ❌ 404 Route Fallback
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// 🛢️ MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully."))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// 🚀 Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
