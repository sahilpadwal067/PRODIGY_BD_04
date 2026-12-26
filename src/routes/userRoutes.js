import express from "express";
import userController from "../controllers/userController.js";

const router = express.Router();

// Get all users with Redis caching
router.get("/", userController.getUsers);

// Update a user
router.put("/:id", userController.updateUser);

// Delete a user
router.delete("/:id", userController.deleteUser);

export default router;
