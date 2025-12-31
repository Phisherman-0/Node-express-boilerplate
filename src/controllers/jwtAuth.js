import jwt from "jsonwebtoken";

import db from "../models/index.js";
import logger from "../config/logger.js";

const User = db.User;

/**
 * JWT Authentication Middleware
 * Verifies JWT token and attaches user to request object
 */
export const jwtAuth = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "No token provided. Authentication required.",
      });
    }

    // Extract token
    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "fallback_secret_key",
    );

    // Find user by ID from token payload
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid token. User not found.",
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Account is deactivated.",
      });
    }

    // Attach user to request object
    req.user = {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token.",
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired.",
      });
    }

    logger.error("JWT Authentication Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error during authentication.",
    });
  }
};

/**
 * Admin Authorization Middleware
 * Requires user to be authenticated and have admin or superAdmin role
 */
export const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  if (!["admin", "superAdmin"].includes(req.user.role)) {
    logger.warn(
      `Unauthorized access attempt by user ${req.user.id} to admin resource`,
    );
    return res.status(403).json({
      success: false,
      message: "Admin access required",
    });
  }

  next();
};

/**
 * Super Admin Authorization Middleware
 * Requires user to be authenticated and have superAdmin role
 */
export const requireSuperAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  if (req.user.role !== "superAdmin") {
    logger.warn(
      `Unauthorized access attempt by user ${req.user.id} to super admin resource`,
    );
    return res.status(403).json({
      success: false,
      message: "Super admin access required",
    });
  }

  next();
};
