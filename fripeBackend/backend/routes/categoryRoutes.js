import express from "express";
const router = express.Router();
import {
  createCategory,
  updateCategory,
  removeCategory,
  listCategory,
  readCategory,
} from "../Controllers/categoryController.js";

import { verifyToken, isAdmin } from "../middleware/verifyToken.js";

router.route("/").post(verifyToken, isAdmin, createCategory);

router
  .route("/:id")
  .put(verifyToken, isAdmin, updateCategory)
  .delete(verifyToken, isAdmin, removeCategory);

router.route("/").get(listCategory);
router.route("/:id").get(readCategory);

export default router;
