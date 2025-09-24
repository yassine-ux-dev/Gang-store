import express from "express";
import {
  signup,
  login,
  logout,
  checkAuth,
  google,
} from "../Controllers/auth.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { OAuth2Client } from "google-auth-library";
import { User } from "../Models/user.model.js";
import jwt from "jsonwebtoken";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const router = express.Router();
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.post("/google", google); // ✅ Route Google ajoutée
router.get("/check-auth", verifyToken, checkAuth);
// router.post("/verify_email", verifyEmail);

export default router;
