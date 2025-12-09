import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Otp from "../models/otp.js";
import User from "../models/user.js";
import Institution from "../models/institution.js";
import Teacher from "../models/teacher.js";
import Student from "../models/student.js";

/* ============================================================
   JWT GENERATION
============================================================ */
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
      referenceId: user.referenceId,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

/* ============================================================
   REGISTER USER (EMAIL + PASSWORD)
============================================================ */
export const register = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ message: "Email, password, and role are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      role,
    });

    // Generate token
    const token = generateToken(user);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Register Error:", err);
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

/* ============================================================
   LOGIN USER (EMAIL + PASSWORD)
============================================================ */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if user has password (they might have registered via OTP only)
    if (!user.password) {
      return res.status(400).json({ message: "Please use OTP login for this account" });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate token
    const token = generateToken(user);

    return res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

/* ============================================================
   SEND OTP  (LOGIN STEP 1)
============================================================ */
const generateOtp = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

export const sendOtp = async (req, res) => {
  try {
    const { role, method, aadhaar, apar, aishe, email } = req.body;

    if (!role || !method) {
      return res
        .status(400)
        .json({ message: "role and method are required" });
    }

    let identifier = "";

    if (method === "aadhaar") identifier = aadhaar;
    if (method === "apar") identifier = apar;
    if (method === "aishe") identifier = aishe;
    if (method === "email") identifier = email;

    if (!identifier) {
      return res
        .status(400)
        .json({ message: "Identifier missing for selected method" });
    }

    let targetUser = null;

    // 📌 Institution login (AISHE)
    if (role === "institution") {
      targetUser = await Institution.findOne({ code: aishe });
      if (!targetUser)
        return res.status(404).json({ message: "Institution not found" });
    }

    // 📌 Teacher login (APAR)
    if (role === "teacher") {
      targetUser = await Teacher.findOne({ aparId: apar });
      if (!targetUser)
        return res.status(404).json({ message: "Teacher not found" });
    }

    // 📌 Student login (Aadhaar)
    if (role === "student") {
      targetUser = await Student.findOne({ aadhaar });
      if (!targetUser)
        return res.status(404).json({ message: "Student not found" });
    }

    // 📌 Government login (Email)
    if (role === "government") {
      targetUser = await User.findOne({ email });
      if (!targetUser)
        return res.status(404).json({ message: "Government user not found" });
    }

    /* =====================================================
        CREATE/CONNECT USER ENTRY IN USER COLLECTION
    ===================================================== */

    let userRecord = await User.findOne({ referenceId: targetUser._id });

    if (!userRecord) {
      userRecord = await User.create({
        referenceId: targetUser._id,
        role,
        email: email || null,
      });
    }

    /* =====================================================
        OTP GENERATION + SAVING
    ===================================================== */

    const otpValue = generateOtp();

    await Otp.create({
      identifier,
      method,
      role,
      otp: otpValue,
      user: userRecord._id,
      consumed: false,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 mins
    });

    console.log(`OTP for ${identifier}: ${otpValue}`);

    return res.json({
      success: true,
      message: "OTP sent successfully",
      devOtp: otpValue, // ⚠ remove in production
    });
  } catch (err) {
    console.error("Send OTP Error:", err);
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

/* ============================================================
   VERIFY OTP  (LOGIN STEP 2)
============================================================ */
export const verifyOtp = async (req, res) => {
  try {
    const { role, method, aadhaar, apar, aishe, email, otp } = req.body;

    if (!role || !method || !otp) {
      return res
        .status(400)
        .json({ message: "role, method and otp are required" });
    }

    let identifier = "";

    if (method === "aadhaar") identifier = aadhaar;
    if (method === "apar") identifier = apar;
    if (method === "aishe") identifier = aishe;
    if (method === "email") identifier = email;

    if (!identifier) {
      return res
        .status(400)
        .json({ message: "Identifier missing for selected method" });
    }

    /* =====================================================
        FIND OTP RECORD
    ===================================================== */

    const otpRecord = await Otp.findOne({
      identifier,
      method,
      role,
      otp,
      consumed: false,
      expiresAt: { $gt: new Date() },
    });

    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    otpRecord.consumed = true;
    await otpRecord.save();

    /* =====================================================
        GET USER RECORD FROM USER TABLE
    ===================================================== */

    let userRecord = await User.findById(otpRecord.user);
    if (!userRecord) {
      return res.status(400).json({ message: "User not found" });
    }

    let instituteId = null;
    let fullUserObject = null;

    /* =====================================================
        DETERMINE instituteId BASED ON ROLE
    ===================================================== */

    // Institution login
    if (role === "institution") {
      const institution = await Institution.findOne({ code: aishe });
      if (!institution)
        return res.status(404).json({ message: "Institution not found" });

      instituteId = institution._id;
      fullUserObject = institution;
    }

    // Teacher login
    if (role === "teacher") {
      const teacher = await Teacher.findOne({ aparId: apar });
      if (!teacher)
        return res.status(404).json({ message: "Teacher not found" });

      instituteId = teacher.instituteId;
      fullUserObject = teacher;
    }

    // Student login
    if (role === "student") {
      const student = await Student.findOne({ aadhaar });
      if (!student)
        return res.status(404).json({ message: "Student not found" });

      instituteId = student.instituteId;
      fullUserObject = student;
    }

    // Government login
    if (role === "government") {
      fullUserObject = userRecord;
      instituteId = null;
    }

    /* =====================================================
        GENERATE TOKEN
    ===================================================== */

    const token = generateToken(userRecord);

    /* =====================================================
        RESPOND TO FRONTEND
    ===================================================== */

    return res.json({
      success: true,
      token,
      user: {
        role: userRecord.role, // ✅ Fixed: return role from userRecord, not the request
        id: userRecord._id,
        referenceId: userRecord.referenceId,
        instituteId,
        ...fullUserObject?.toObject(),
      },
    });
  } catch (err) {
    console.error("Verify OTP Error:", err);
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};