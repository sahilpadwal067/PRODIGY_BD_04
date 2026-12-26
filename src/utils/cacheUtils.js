import redisClient from "../config/redis.js";

const invalidateUsersCache = async () => {
    await redisClient.del("users");
};

export default invalidateUsersCache;