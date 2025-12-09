import express from "express";
import {
  createReport,
  listReports,
} from "../controllers/govReportController.js";

import {
  authMiddleware,
  requireRole,
} from "../middleware/auth.js";

const router = express.Router();

// ==========================
// CREATE GOV REPORT (Admin Only)
// ==========================
router.post(
  "/",
  authMiddleware,
  requireRole("admin"),   // only admin can generate AI govt reports
  createReport
);

// ==========================
// LIST ALL REPORTS (Admin + Govt Officer)
// ==========================
router.get(
  "/",
  authMiddleware,         // must be logged in
  // requireRole("admin", "gov-officer"), // optional if you add gov role later
  listReports
);

export default router;

