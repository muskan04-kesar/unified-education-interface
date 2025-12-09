// backend/middleware/auth.js
import jwt from "jsonwebtoken";
import User from "../models/user.js";

/**
 * AUTH MIDDLEWARE
 * Validates JWT token and attaches the user object to req.user
 */
export const authMiddleware = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authorization required: No token provided",
      });
    }

    const token = header.split(" ")[1];

    // validate token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // get user from DB
    const user = await User.findById(decoded.id).select("-password -__v");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid token: User does not exist",
      });
    }

    req.user = user; // attach full user object
    next();

  } catch (error) {
    console.error("Auth Error:", error.message);

    return res.status(401).json({
      success: false,
      message:
        error.name === "TokenExpiredError"
          ? "Token expired, please log in again"
          : "Authentication failed",
    });
  }
};


/**
 * ROLE AUTHORIZATION MIDDLEWARE
 * Allows only specific roles to access routes
 * @example requireRole("admin")
 * @example requireRole(["admin", "teacher"])
 */
export const requireRole = (roles) => {
  return (req, res, next) => {

    const allowedRoles = Array.isArray(roles) ? roles : [roles];

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Login required",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied: This action requires roles: ${allowedRoles.join(", ")}`,
      });
    }

    next();
  };
};
