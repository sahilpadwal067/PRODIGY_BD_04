
import prisma from "../config/prisma.js";
import redisClient from "../config/redis.js";

const userController = {
    // Get all users with Redis caching
    async getUsers(req, res) {
        try {
            const cachedUsers = await redisClient.get("users");

            if (cachedUsers) {
                return res.status(200).json({
                    source: "Redis Cache",
                    data: JSON.parse(cachedUsers)
                });
            }

            const users = await prisma.user.findMany({
                select: {
                    id: true,
                    name: true,
                    email: true,
                    age: true,
                    role: true
                }
            });

            await redisClient.setEx("users", 60, JSON.stringify(users));

            return res.status(200).json({
                source: "MySQL Database",
                data: users
            });

        } catch (error) {
            console.error("Get users error:", error.message);
            return res.status(500).json({
                message: "Internal server error"
            });
        }
    },

    // Update a user
    async updateUser(req, res) {
        try {
            const { name, email, age } = req.body;

            const updatedUser = await prisma.user.update({
                where: { id: req.params.id },
                data: { name, email, age }
            });

            // Invalidate users cache
            try {
                await redisClient.del("users");
            } catch (error) {
                console.error("Cache invalidation failed:", error.message);
            }

            return res.status(200).json({
                message: "User updated successfully",
                data: updatedUser
            });

        } catch (error) {
            if (error.code === "P2025") {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    },

    // Delete a user
    async deleteUser(req, res) {
        try {
            await prisma.user.delete({
                where: { id: req.params.id }
            });

            // Invalidate users cache
            try {
                await redisClient.del("users");
            } catch (error) {
                console.error("Cache invalidation failed:", error.message);
            }

            return res.status(200).json({
                message: "User deleted successfully"
            });

        } catch (error) {
            if (error.code === "P2025") {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    }
};

export default userController;
