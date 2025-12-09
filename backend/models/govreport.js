import mongoose from "mongoose";

const govReportSchema = new mongoose.Schema(
  {
    // Which institute the report belongs to
    instituteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institute", // FIX → must match your institute model name
      required: true,
    },

    // Example: "2025-01" or "January-2025"
    month: {
      type: String,
      required: true,
    },

    attendanceRate: {
      type: Number,
      min: 0,
      max: 100,
    },

    // Performance per class (AI-generated)
    classWisePerformance: {
      type: Map,
      of: Number, 
      default: {},
    },

    // Students flagged at risk
    dropoutRiskList: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],

    // NIRF-related structured metrics
    nirfMetrics: {
      teachingLearningResources: Number,
      researchAndProfessionalPractice: Number,
      graduationOutcome: Number,
      outreachInclusivity: Number,
      perception: Number,
      overallScore: Number,
    },

    // Infrastructure structured metrics
    infraMetrics: {
      classrooms: Number,
      labs: Number,
      smartClassrooms: Number,
      hostelCapacity: Number,
      internetBandwidthMbps: Number,
    },

    // Teacher APAR analytics
    aparSummary: {
      averageScore: Number,
      topPerformingTeachers: Array,
      lowPerformers: Array,
    },

    // AI-generated insights in one paragraph
    aiInsights: {
      type: String,
    },

    // AI-generated final summary
    summary: {
      type: String,
    },
  },
  { timestamps: true }
);

// Prevent OverwriteModelError (important)
export default mongoose.models.GovReport ||
  mongoose.model("GovReport", govReportSchema);
