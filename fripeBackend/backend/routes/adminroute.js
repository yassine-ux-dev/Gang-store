import express from "express";
import { isAdmin, verifyToken } from "../middleware/verifyToken.js";
import { getUsers } from "../Controllers/admin.js";

const router = express.Router();

// Secure admin route to get all users
router.get("/users", verifyToken, isAdmin, getUsers);

export default router;
