import jwt from "jsonwebtoken";

import { User } from "../Models/user.model.js"; // adjust the path

export const protectRoute = async (req, res, next) => {
  try {
    let token;

    // 1️⃣ Get token from cookies
    if (req.cookies?.token) {
      token = req.cookies.token;
    }
    // 2️⃣ Or get token from Authorization header
    else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // 3️⃣ If no token, block access
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized - No token provided" });
    }

    console.log("Received token:", token);

    // 4️⃣ Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5️⃣ Get user ID from token
    const userId = decoded.id || decoded.userId;

    // 6️⃣ Fetch user from DB without password
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(401).json({ message: "Unauthorized - User not found" });
    }

    // 7️⃣ Attach user to request
    req.user = user;
    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    return res
      .status(401)
      .json({ message: "Unauthorized - Invalid or expired token" });
  }
};

// حماية مسارات الادمن فقط
export const adminRoute = (req, res, next) => {
  if (req.user?.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Access denied - Admin only" });
  }
};
