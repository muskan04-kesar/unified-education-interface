import Student from "../models/student.js";
import Teacher from "../models/teacher.js";
import Institution from "../models/institution.js";

/* ======================================================
   ADD STUDENT
====================================================== */
export const addStudent = async (req, res) => {
  try {
    const instituteId = req.headers["institute-id"];

    if (!instituteId) {
      return res.status(400).json({ message: "Institute ID missing" });
    }

    const student = await Student.create({
      ...req.body,
      instituteId,
    });

    return res.json({
      success: true,
      message: "Student added successfully",
      student,
    });
  } catch (err) {
    console.error("Error adding student:", err);
    res.status(500).json({ message: "Internal error", error: err.message });
  }
};

/* ======================================================
   ADD TEACHER
====================================================== */
export const addTeacher = async (req, res) => {
  try {
    const instituteId = req.headers["institute-id"];

    if (!instituteId) {
      return res.status(400).json({ message: "Institute ID missing" });
    }

    const teacher = await Teacher.create({
      ...req.body,
      instituteId,
    });

    return res.json({
      success: true,
      message: "Teacher added successfully",
      teacher,
    });
  } catch (err) {
    console.error("Error adding teacher:", err);
    res.status(500).json({ message: "Internal error", error: err.message });
  }
};

/* ======================================================
   GET STUDENTS
====================================================== */
export const getStudents = async (req, res) => {
  try {
    const { instituteId } = req.params;

    const students = await Student.find({ instituteId });

    res.json({ success: true, students });
  } catch (err) {
    console.error("Error fetching students:", err);
    res.status(500).json({ message: "Internal error", error: err.message });
  }
};

/* ======================================================
   GET TEACHERS
====================================================== */
export const getTeachers = async (req, res) => {
  try {
    const { instituteId } = req.params;

    const teachers = await Teacher.find({ instituteId });

    res.json({ success: true, teachers });
  } catch (err) {
    console.error("Error fetching teachers:", err);
    res.status(500).json({ message: "Internal error", error: err.message });
  }
};
