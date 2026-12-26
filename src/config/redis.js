
import { createClient } from "redis";

const redisClient = createClient({
    username: process.env.REDIS_USERNAME,
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT)
    }
});

// Handle Redis connection errors
redisClient.on("error", (error) => {
    console.error("Redis Client Error:", error.message);
});

export default redisClient;
