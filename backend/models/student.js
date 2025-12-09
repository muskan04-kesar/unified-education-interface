import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({

  // Public-safe student ID
  studentUUID: {
    type: String,
    unique: true,
    sparse: true
  },

  // Link to auth user
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  // Aadhaar number
  aadhaar: {
    type: String,
    required: true,
    unique: true
  },

  aadhaarVerified: {
    type: Boolean,
    default: false
  },

  aadhaarVerifiedAt: Date,

  // Basic details
  dob: Date,

  gender: {
    type: String,
    enum: ["male", "female", "other"]
  },

  address: String,
  district: String,
  state: String,

  guardianName: String,
  guardianPhone: String,

  // Institution and class mapping
  instituteId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Institution",
    required: true
  },

  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true
  },

  // Previous records
  previousRecords: {
    type: [mongoose.Schema.Types.Mixed],
    default: []
  },

  certificates: {
    type: [mongoose.Schema.Types.Mixed],
    default: []
  },

  // Analytics and AI insights
  badges: {
    type: [String],
    default: []
  },

  performanceScore: {
    type: Number,
    default: 0
  },

  riskLevel: {
    type: String,
    enum: ["low", "medium", "high"],
    default: "low"
  },

  aiInsights: {
    type: String
  }

}, { timestamps: true });

// Indexes
studentSchema.index({ aadhaar: 1 }, { unique: true });
studentSchema.index({ studentUUID: 1 }, { unique: true, sparse: true });

// ✅ CORRECT EXPORT
export default mongoose.models.Student ||
  mongoose.model("Student", studentSchema);
