import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
  {
    // Personal Info
    firstName: String,
    lastName: String,
    email: {
      type: String,
      unique: true,
      required: true,
    },
    phone: String,
    aadhaar: {
      type: String,
      unique: true,
    },
    dateOfBirth: Date,
    gender: String,

    // Professional Info
    aparId: {
      type: String,
      unique: true,
    },
    designation: String,
    department: String,
    specialization: String,
    qualification: String,
    experience: Number,
    joiningDate: Date,

    // Employment Details
    employeeId: {
      type: String,
      unique: true,
    },
    employmentType: String,
    salary: Number,

    // Address
    address: String,
    city: String,
    state: String,
    pincode: String,

    // Emergency Contact
    emergencyContact: String,
    emergencyPhone: String,

    // Research
    previousInstitution: String,
    researchArea: String,
    publications: Number,

    // Institution Mapping
    instituteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institution",
      required: true,
    },
  },
  { timestamps: true }
);

// IMPORTANT FIX → prevents OverwriteModelError
export default mongoose.models.Teacher ||
  mongoose.model("Teacher", teacherSchema);
