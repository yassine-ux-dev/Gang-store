import jwt from "jsonwebtoken";
import { User } from "../Models/user.model.js";

// Token verification middleware
export const verifyToken = async (req, res, next) => {
  const token =
    req.cookies?.token || req.headers?.authorization?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Authentication required: No token provided",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select(
      "-password -refreshToken"
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found - invalid token",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    let status = 500;
    let message = "Authentication error";

    if (error instanceof jwt.JsonWebTokenError) {
      status = 401;
      message = "Invalid or expired token";
    } else if (error instanceof jwt.TokenExpiredError) {
      status = 401;
      message = "Session expired - please login again";
    }

    return res.status(status).json({
      success: false,
      message,
      ...(process.env.NODE_ENV === "development" && { error: error.message }),
    });
  }
};

// Admin check middleware
export const isAdmin = (req, res, next) => {
  if (!req.user?.role) {
    return res.status(403).json({
      success: false,
      message: "User role information missing",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Administrator privileges required",
      yourRole: req.user.role, // Helpful for debugging
    });
  }

  next();
};
