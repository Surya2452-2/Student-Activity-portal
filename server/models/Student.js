const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/\S+@\S+\.\S+/, "Please use a valid email address"],
    },
    rollNo: {
      type: String,
      required: [true, "Roll number is required"],
      unique: true,
      trim: true,
    },
    activities: {
      type: String,
      required: [true, "Activity is required"],
      trim: true,
    },

    // Optional: Reference to Activity collection
    // activityId: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "Activity"
    // }
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  }
);

module.exports = mongoose.model("Student", studentSchema);
