// models/Subject.js
import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    code: {
      type: String,
      trim: true,   // Example: CS101
    },

    department: {
      type: String,
      trim: true,   // CSE, ECE, etc.
    },

    semester: {
      type: Number, // 1–8
    },

    // Optional: subject type (Theory / Lab)
    type: {
      type: String,
      enum: ["Theory", "Lab", "Tutorial"],
      default: "Theory",
    }
  },
  { timestamps: true }
);

export default mongoose.model("Subject", subjectSchema);
