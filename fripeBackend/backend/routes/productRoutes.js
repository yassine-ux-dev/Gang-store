import express from "express";
import formidable from "express-formidable";
import checkId from "../middleware/checkId.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
// Get equivalent of __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

import { verifyToken, isAdmin } from "../middleware/verifyToken.js";

import {
  addProduct,
  updateProductDetails,
  removeProduct,
  fetchProducts,
  fetchProductsById,
  fetchAllProducts,
  addProductReview,
  fetchTopProducts,
  fetchNewProducts,
} from "../Controllers/productController.js";

router
  .route("/")
  .get(fetchProducts)
  .post(verifyToken, formidable(), isAdmin, addProduct);

router.route("/allproducts").get(fetchAllProducts);
router.route("/:id/reviews").post(verifyToken, isAdmin, addProductReview);
router.get("/top", fetchTopProducts);
router.get("/new", fetchNewProducts);
router
  .route("/:id")
  .get(fetchProductsById)
  .put(verifyToken, formidable(), isAdmin, updateProductDetails)
  .delete(verifyToken, isAdmin, removeProduct);
// In your backend routes (e.g., productRoutes.js)

router.get("/verify-image/:filename", async (req, res) => {
  const filename = req.params.filename;
  const uploadsPath = path.join(__dirname, "../uploads"); // Adjust based on your structure
  const filePath = path.join(uploadsPath, filename);

  try {
    const exists = fs.existsSync(filePath);
    let isReadable = false;

    if (exists) {
      fs.accessSync(filePath, fs.constants.R_OK);
      isReadable = true;
    }

    res.json({
      exists,
      isReadable,
      absolutePath: filePath,
      url: `http://localhost:3000/uploads`,
      directoryContents: exists ? fs.readdirSync(uploadsPath) : [],
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
});
export default router;
