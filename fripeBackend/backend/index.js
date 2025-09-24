import express from "express";
import path from "path";
import cors from "cors";
import dotenv from "dotenv";
import session from "express-session";
import cookieParser from "cookie-parser";
import fs from "fs";
import orderRoutes from "./routes/orderRoutes.js";
import { connectDB } from "./db/connectDB.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/auth.route.js";
import adminroute from "./routes/adminroute.js";
import uploadRoutes from "./routes/upload.routes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import { fileURLToPath } from "url";
import { dirname } from "path";
import google from "./routes/google.router.js";
import cartRoutes from "./routes/cart.route.js";
import adminOrderRoutes from "./routes/adminOrderRoutes.js";

dotenv.config();
console.log(
  "GOOGLE_CLIENT_ID:",
  process.env.GOOGLE_CLIENT_ID ? "defined" : "not defined"
);
const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const uploadsDir = path.join(__dirname, "uploads");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Add verification route
app.get("/verify-upload/:filename", (req, res) => {
  const filePath = path.join(uploadsDir, req.params.filename);
  const exists = fs.existsSync(filePath);

  res.json({
    exists,
    absolutePath: filePath,
    urlPath: `/uploads`,
  });
});

// Log all incoming requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
// ✅ Only one CORS middleware
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: process.env.JWT_SECRET || "secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // Use true if you're on HTTPS
  })
);

// 🛣️ API routes
// ✅ CORRECTION: Supprimer le routeur google dupliqué
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminroute);
app.use("/api/products", productRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

// app.use("/api/admin/orders", adminOrderRoutes);

// 🚀 Start server
app.listen(PORT, () => {
  connectDB();
  console.log("Server is running on port", PORT);
});
