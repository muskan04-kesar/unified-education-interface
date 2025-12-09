import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import AadhaarAuditLog from "../models/aadhaarAuditLog.js";

import Student from "../models/student.js";

// SurePass service functions
import { verifyAadhaarOTP, verifyAadhaarWithOTP } from "../services/aadhaarService.js";

const router = express.Router();

/*-----------------------------------------------------------------------
 🔹 1. BASIC AADHAAR FORMAT CHECK  
------------------------------------------------------------------------*/
router.post("/validate", authMiddleware, async (req, res) => {
  const { aadhaar } = req.body;

  if (!aadhaar || aadhaar.length !== 12) {
    return res.status(400).json({ message: "Invalid Aadhaar format" });
  }

  return res.json({ valid: true, message: "Aadhaar format valid" });
});

/*-----------------------------------------------------------------------
 🔹 2. GENERATE OTP  
------------------------------------------------------------------------*/
router.post("/otp", authMiddleware, async (req, res) => {
  try {
    const { aadhaar } = req.body;

    if (!aadhaar) {
      return res.status(400).json({ message: "Aadhaar number required" });
    }

    const response = await verifyAadhaarOTP(aadhaar);
    return res.json(response);

  } catch (error) {
    res.status(500).json({ message: "OTP generation error", error: error.message });
  }
});

/*-----------------------------------------------------------------------
 🔹 3. VERIFY OTP  
------------------------------------------------------------------------*/
router.post("/otp/verify", authMiddleware, async (req, res) => {
  try {
    const { client_id, otp } = req.body;

    if (!client_id || !otp) {
      return res.status(400).json({ message: "client_id and OTP required" });
    }

    const response = await verifyAadhaarWithOTP(client_id, otp);
    return res.json(response);

  } catch (error) {
    res.status(500).json({ message: "OTP verification error", error: error.message });
  }
});

/*-----------------------------------------------------------------------
 🔹 4. VERIFY + SAVE TO DATABASE  
------------------------------------------------------------------------*/
router.post("/verify-and-save", authMiddleware, async (req, res) => {
  try {
    const { client_id, otp } = req.body;

    if (!client_id || !otp) {
      return res.status(400).json({ message: "client_id and OTP are required" });
    }

    // Step 1: Verify OTP with SurePass
    const response = await verifyAadhaarWithOTP(client_id, otp);
    if (!response.success) {
      return res.status(400).json({
        message: "Aadhaar verification failed",
        error: response.error
      });
    }

    const details = response.data;

    // Step 2: Save in DB (student model)
    const studentId = req.user._id;

    await Student.findByIdAndUpdate(studentId, {
      aadhaar: {
        number: details.aadhaar_last_4_digits,
        verified: true,
        name: details.full_name,
        dob: details.dob,
        gender: details.gender,
        address: details.address,
        lastVerifiedAt: new Date()
      }
    });

    // Step 3: Save audit log
    await AadhaarAuditLog.create({
      studentId,
      action: "aadhaar_verified",
      performedBy: req.user._id,
      ipAddress: req.ip
    });

    return res.json({
      success: true,
      message: "Aadhaar verified and saved",
      details
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
});

/*-----------------------------------------------------------------------
 🔹 EXPORT  
------------------------------------------------------------------------*/
export default router;
