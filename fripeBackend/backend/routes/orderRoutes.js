import express from "express";
import {
  createOrder,
  getAllOrders,
  getUserOrders,
  updateStatus,
} from "../Controllers/order.controller.js";
const router = express.Router();
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";
// User creates order
router.post("/", createOrder);
router.get("/user/:userId", getUserOrders);

// Admin fetches all orders
router.get("/", protectRoute, getAllOrders);
router.put("/status", protectRoute, updateStatus);

export default router;
