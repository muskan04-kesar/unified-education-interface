// models/aadhaarAuditLog.js
import mongoose from "mongoose";

const auditSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  action: { type: String, required: true }, 
  performedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  timestamp: { type: Date, default: Date.now },
  ipAddress: { type: String }
});

// Create the model
const AadhaarAuditLog = mongoose.model("AadhaarAuditLog", auditSchema);

// Export it
export default AadhaarAuditLog;
