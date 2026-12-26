import express from "express";
import redisController from "../controllers/redisController.js";

const router = express.Router();

// Redis testing route
router.get("/test", redisController.testRedis);

export default router;