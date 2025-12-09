// routes/authRoutes.js
// routes/authRoutes.js
import express from "express";
import { sendOtp, verifyOtp } from "../controllers/authcontroller.js";

const router = express.Router();

/**
 * @route   POST /api/auth/send-otp
 * @desc    Send OTP for Aadhaar/APAR/AISHE/Email login
 * @access  Public
 */
router.post("/send-otp", sendOtp);

/**
 * @route   POST /api/auth/verify-otp
 * @desc    Verify OTP and issue JWT
 * @access  Public
 */
router.post("/verify-otp", verifyOtp);

export default router;