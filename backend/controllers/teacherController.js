import Teacher from "../models/Teacher.js";
import Apar from "../models/apar.js";
import Subject from "../models/subject.js";
import Student from "../models/Student.js";
import Performance from "../models/Performance.js";
import mongoose from "mongoose";

// -------------------------------------------
// ⭐ GET ALL TEACHERS WITH FILTERS
// -------------------------------------------
export const getAllTeachers = async (req, res) => {
  try {
    const { department, designation, status } = req.query;
    const instituteId = req.user.instituteId;

    const filter = { instituteId };

    if (department) filter.department = department;
    if (designation) filter.designation = designation;
    if (status) filter.status = status;

    const teachers = await Teacher.find(filter)
      .populate("subjects")
      .populate("apars")
      .sort({ createdAt: -1 });

    res.json(teachers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// -------------------------------------------
// ⭐ GET TEACHER PROFILE
// -------------------------------------------
export const getTeacherDetails = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.teacherId)
      .populate("subjects")
      .populate("apars")
      .lean();

    if (!teacher)
      return res.status(404).json({ message: "Teacher not found" });

    res.json(teacher);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// -------------------------------------------
// ⭐ TEACHER DASHBOARD SUMMARY
// -------------------------------------------
export const getTeacherDashboard = async (req, res) => {
  try {
    const teacherId = req.params.teacherId;

    const studentsCount = await Student.countDocuments({
      assignedTeacher: teacherId,
    });

    const recentApar = await Apar.find({ teacher: teacherId })
      .sort({ year: -1 })
      .limit(3)
      .lean();

    res.json({
      totalStudents: studentsCount,
      recentApar,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// -------------------------------------------
// ⭐ TEACHER ANALYTICS
// -------------------------------------------
export const getTeacherAnalytics = async (req, res) => {
  try {
    const teacherId = req.params.teacherId;

    const performances = await Performance.find({ teacher: teacherId }).lean();

    const totalStudents = performances.length;

    const averageScore =
      totalStudents > 0
        ? performances.reduce((acc, p) => acc + p.finalScore, 0) /
          totalStudents
        : 0;

    const topStudents = performances
      .sort((a, b) => b.finalScore - a.finalScore)
      .slice(0, 5);

    const weakStudents = performances
      .sort((a, b) => a.finalScore - b.finalScore)
      .slice(0, 5);

    res.json({
      totalStudents,
      averageScore,
      topStudents,
      weakStudents,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// -------------------------------------------
// ⭐ UPDATE TEACHER
// -------------------------------------------
export const updateTeacher = async (req, res) => {
  try {
    const updates = req.body;

    if (updates.subjects && Array.isArray(updates.subjects)) {
      const subjectIds = [];

      for (const s of updates.subjects) {
        if (mongoose.Types.ObjectId.isValid(s)) {
          subjectIds.push(s);
        } else {
          let subject = await Subject.findOne({ name: s });
          if (!subject) subject = await Subject.create({ name: s });
          subjectIds.push(subject._id);
        }
      }

      updates.subjects = subjectIds;
    }

    const updated = await Teacher.findByIdAndUpdate(
      req.params.teacherId,
      updates,
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: "Teacher not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// -------------------------------------------
// ⭐ DELETE TEACHER
// -------------------------------------------
export const deleteTeacher = async (req, res) => {
  try {
    await Teacher.findByIdAndDelete(req.params.teacherId);
    res.json({ message: "Teacher removed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
