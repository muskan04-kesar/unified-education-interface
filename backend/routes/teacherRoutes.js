import express from "express";
import {
  getAllTeachers,
  getTeacherDetails,
  getTeacherDashboard,
  getTeacherAnalytics,
  updateTeacher,
  deleteTeacher,
} from "../controllers/teacherController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// ⭐ Get all teachers (filters available)
router.get("/", authMiddleware, getAllTeachers);

// ⭐ Get single teacher full details
router.get("/:teacherId", authMiddleware, getTeacherDetails);

// ⭐ Teacher dashboard tiles
router.get("/:teacherId/dashboard", authMiddleware, getTeacherDashboard);

// ⭐ Teacher deep analytics
router.get("/:teacherId/analytics", authMiddleware, getTeacherAnalytics);

// ⭐ Update teacher
router.put("/:teacherId", authMiddleware, updateTeacher);

// ⭐ Delete teacher
router.delete("/:teacherId", authMiddleware, deleteTeacher);

export default router;
