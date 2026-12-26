
import "dotenv/config";

import app from "./app.js";
import prisma from "./config/prisma.js";
import redisClient from "./config/redis.js";

const PORT = 5000;

const requiredEnvVariables = [
    "DATABASE_URL",
    "DATABASE_HOST",
    "DATABASE_PORT",
    "DATABASE_USER",
    "DATABASE_PASSWORD",
    "DATABASE_NAME",
    "JWT_SECRET",
    "REDIS_USERNAME",
    "REDIS_PASSWORD",
    "REDIS_HOST",
    "REDIS_PORT"
];

const startServer = async () => {
    try {
        const missingVariables = requiredEnvVariables.filter(
            (variable) => !process.env[variable]
        );

        if (missingVariables.length > 0) {
            throw new Error(
                `Missing environment variables: ${missingVariables.join(", ")}`
            );
        }

        // Connect to MySQL
        await prisma.$connect();
        console.log("MySQL database connected successfully!");

        // Connect to Redis
        await redisClient.connect();
        console.log("Redis connected successfully!");

        // Start Express server
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
