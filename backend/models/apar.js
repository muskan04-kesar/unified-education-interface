// models/Apar.js
import mongoose from "mongoose";

const aparSchema = new mongoose.Schema(
  {
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },

    year: {
      type: Number,
      required: true,
    },

    scores: {
      teachingQuality: { type: Number, default: 0 },
      punctuality: { type: Number, default: 0 },
      subjectKnowledge: { type: Number, default: 0 },
      studentFeedback: { type: Number, default: 0 },
      researchWork: { type: Number, default: 0 },
      overallScore: { type: Number, default: 0 },
    },

    remarks: String,
  },
  { timestamps: true }
);

export default mongoose.model("Apar", aparSchema);
