import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: false,   // ✅ FIXED — NO LONGER REQUIRED
    },

    email: {
      type: String,
      default: null,
    },

    role: {
      type: String,
      enum: ["government", "institution", "teacher", "student"],
      required: true,
    },

    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "role",
      required: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
