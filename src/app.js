import express from "express";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import redisRoutes from "./routes/redisRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Prodigy BD Task 4 API is running"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Admin routes
app.use("/api/admin", adminRoutes);

// Redis routes
app.use("/api/redis", redisRoutes);

// User routes with Redis caching
app.use("/api/users", userRoutes);

export default app;