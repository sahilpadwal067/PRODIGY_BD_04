import express from "express";
import authController from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// Register a new user
router.post("/register", authController.register);

// Login an existing user
router.post("/login", authController.login);

// Get logged-in user's profile (protected route)
router.get("/profile", authMiddleware, authController.getProfile);

export default router;