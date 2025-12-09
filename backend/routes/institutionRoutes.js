import express from "express";
import {
  addStudent,
  addTeacher,
  getStudents,
  getTeachers,
} from "../controllers/institutionController.js";  // IMPORTANT

const router = express.Router();

// Add Student
router.post("/add-student", addStudent);

// Add Teacher
router.post("/add-teacher", addTeacher);

// Fetch all students of institute
router.get("/:instituteId/students", getStudents);

// Fetch all teachers of institute
router.get("/:instituteId/teachers", getTeachers);

export default router;
