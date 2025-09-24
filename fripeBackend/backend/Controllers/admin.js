import { User } from "../Models/user.model.js";

export const getUsers = async (req, res) => {
  try {
    // Get all users excluding sensitive information
    const users = await User.find()
      .select("-password -refreshToken -__v")
      .lean(); // Convert to plain JavaScript objects

    if (!users || users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No users found",
      });
    }

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Error in getUsers:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching users",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};
