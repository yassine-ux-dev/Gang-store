import express from "express";
import {
  addToCart,
  getCartProducts,
  removeAllFromCart,
  updateQuantity, // Correction du nom: updateQunatity -> updateQuantity
} from "../Controllers/cart.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.get("/", verifyToken, getCartProducts);
router.post("/", verifyToken, addToCart);
router.delete("/", verifyToken, removeAllFromCart);
router.put("/:id", verifyToken, updateQuantity); // Correction du nom

export default router;
