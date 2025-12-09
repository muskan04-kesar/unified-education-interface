import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    identifier: {
      type: String,
      required: true, // email / aadhaar / apar / aishe code
    },
    method: {
      type: String,
      enum: ["aadhaar", "apar", "aishe", "email"],
      required: true,
    },
    role: {
      type: String,
      required: true, // government | institution | teacher | student
    },
    otp: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    consumed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // auto-delete after expiry

export default mongoose.model("Otp", otpSchema);
