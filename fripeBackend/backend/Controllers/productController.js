import mongoose from "mongoose";
import asyncHandler from "../middleware/asyncHandler.js";
import Product from "../Models/product.Model.js";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.resolve(); // only if using ES modules

// In your product controller
const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      brand,
      quantity,
      countInStock,
    } = req.fields;
    const { image } = req.files;

    if (
      !name ||
      !description ||
      !price ||
      !category ||
      !brand ||
      !quantity ||
      !countInStock ||
      !image
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Move image to /uploads
    const uploadsDir = path.join(__dirname, "/uploads");
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

    const imagePath = `/uploads/${Date.now()}_${image.name}`;
    const destPath = path.join(__dirname, imagePath);
    fs.copyFileSync(image.path, destPath);

    // Save product with correct path
    const product = new Product({
      name,
      description,
      price,
      category,
      brand,
      quantity,
      countInStock,
      image: imagePath, // example: /uploads/1720798499999_V6.jpg
    });

    await product.save();

    res.status(201).json({ message: "Product created", product });
  } catch (error) {
    console.error("Add product error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateProductDetails = asyncHandler(async (req, res) => {
  try {
    const { name, description, price, category, quantity, brand } = req.fields;

    // Vérification des champs
    switch (true) {
      case !name:
        throw new Error("Product name is required");
      case !description:
        throw new Error("Product description is required");
      case !price:
        throw new Error("Product price is required");
      case !category:
        throw new Error("Product category is required");
      case !quantity:
        throw new Error("Product quantity is required");
      case !brand:
        throw new Error("Product brand is required");
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.fields },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Pas besoin d'appeler save(), la mise à jour est déjà faite
    res.json(product);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(400).json({ message: error.message });
  }
});

const removeProduct = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product removed successfully" });
  } catch (error) {
    console.error("Error removing product:", error);
    res.status(400).json({ message: error.message });
  }
});
const fetchProducts = asyncHandler(async (req, res) => {
  try {
    const pageSize = Number(req.query.pageSize) || 6;
    const page = Number(req.query.pageNumber) || 1;

    const keyword = req.query.keyword
      ? { name: { $regex: req.query.keyword, $options: "i" } }
      : {};

    const count = await Product.countDocuments({ ...keyword });

    const products = await Product.find({ ...keyword })
      .limit(pageSize) // <-- ici c'était mal écrit
      .skip(pageSize * (page - 1));

    res.json({ products, page, pages: Math.ceil(count / pageSize) });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

const fetchProductsById = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      return res.json(product);
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    res.status(400).json({ error: "Product not found" });
  }
});
const fetchAllProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({});

    // Ensure image URLs are properly formatted
    const formattedProducts = products.map((product) => ({
      ...product._doc,
      image: product.image ? `/uploads/${path.basename(product.image)}` : null,
    }));

    res.json(formattedProducts);
  } catch (error) {
    console.error("Error fetching all products:", error);
    res.status(400).json({ message: error.message });
  }
});

const addProductReview = asyncHandler(async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
      const alreadyReviewed = product.reviews.find(
        (r) => r.user.toString() === req.user._id.toString()
      );
      if (alreadyReviewed) {
        res.status(400);
        throw new Error("Product already reviewed");
      }

      const review = {
        name: req.user.name,
        rating: Number(rating),
        comment,
        user: req.user._id,
      };

      product.reviews.push(review);
      product.numReviews = product.reviews.length;

      product.rating =
        product.reviews.reduce((acc, item) => item.rating + acc, 0) /
        product.reviews.length;

      await product.save();
      res.status(201).json({ message: "Review added successfully", review });
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  } catch (error) {
    console.error("Error adding product review:", error);
    res.status(400).json({ message: error.message });
  }
});

const fetchTopProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({}).sort({ _id: -1 }).limit(5);
    res.json(products);
  } catch (error) {
    console.error("Error fetching top products:", error);
    res.status(400).json({ message: error.message });
  }
});
const fetchNewProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 }).limit(4);
    res.json(products);
  } catch (error) {
    console.error("Error fetching new products:", error);
    res.status(400).json({ message: error.message });
  }
});

export {
  addProduct,
  updateProductDetails,
  removeProduct,
  fetchProducts,
  fetchProductsById,
  fetchAllProducts,
  addProductReview,
  fetchTopProducts,
  fetchNewProducts,
};
