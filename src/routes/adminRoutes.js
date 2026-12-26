import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import adminController from "../controllers/adminController.js";

const router = express.Router();

// Admin-only dashboard
router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("ADMIN"),
    adminController.getDashboard
);

export default router;