import redisClient from "../config/redis.js";

const redisController = {
    async testRedis(req, res) {
        try {
            // Store data in Redis
            await redisClient.set("test_key", "Redis is working!");

            // Retrieve data from Redis
            const result = await redisClient.get("test_key");

            return res.status(200).json({
                message: "Redis test successful",
                data: result
            });

        } catch (error) {
            console.error("Redis test failed:", error.message);

            return res.status(500).json({
                message: "Redis test failed"
            });
        }
    }
};

export default redisController;