
import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import invalidateUsersCache from "../utils/cacheUtils.js";

const authController = {

    // REGISTER USER
    async register(req, res) {
        try {
            const { name, email, age, password } = req.body || {};

            // Check required fields
            if (!name || !email || age === undefined || !password) {
                return res.status(400).json({
                    message: "All fields are required"
                });
            }

            // Validate name
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    message: "Invalid name"
                });
            }

            // Validate email
            if (
                typeof email !== "string" ||
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
            ) {
                return res.status(400).json({
                    message: "Invalid email"
                });
            }

            // Validate age
            if (
                typeof age !== "number" ||
                !Number.isInteger(age) ||
                age <= 0
            ) {
                return res.status(400).json({
                    message: "Age must be a positive integer"
                });
            }

            // Validate password
            if (typeof password !== "string" || password.length < 8) {
                return res.status(400).json({
                    message: "Password must contain at least 8 characters"
                });
            }

            // Check whether email already exists
            const existingUser = await prisma.user.findUnique({
                where: {
                    email: email.trim().toLowerCase()
                }
            });

            if (existingUser) {
                return res.status(409).json({
                    message: "Email already registered"
                });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            // Create user in MySQL
            const newUser = await prisma.user.create({
                data: {
                    name: name.trim(),
                    email: email.trim().toLowerCase(),
                    age,
                    password: hashedPassword
                }
            });

            // Invalidate cached users list
            try {
                await invalidateUsersCache();
            } catch (error) {
                console.error("Cache invalidation failed:", error.message);
            }

            return res.status(201).json({
                message: "User registered successfully",
                data: {
                    id: newUser.id,
                    name: newUser.name,
                    email: newUser.email,
                    age: newUser.age,
                    role: newUser.role
                }
            });

        } catch (error) {
            console.error("Registration error:", error);

            // Handle duplicate email error
            if (error.code === "P2002") {
                return res.status(409).json({
                    message: "Email already registered"
                });
            }

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    },

    // LOGIN USER
    async login(req, res) {
        try {
            const { email, password } = req.body || {};

            // Check required fields
            if (!email || !password) {
                return res.status(400).json({
                    message: "Email and password are required"
                });
            }

            // Validate email type and format
            if (
                typeof email !== "string" ||
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
            ) {
                return res.status(400).json({
                    message: "Invalid email format"
                });
            }

            // Validate password type
            if (typeof password !== "string") {
                return res.status(400).json({
                    message: "Password must be a string"
                });
            }

            // Find user in database
            const user = await prisma.user.findUnique({
                where: {
                    email: email.trim().toLowerCase()
                }
            });

            if (!user) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }

            // Compare entered password with hashed password
            const isPasswordValid = await bcrypt.compare(
                password,
                user.password
            );

            if (!isPasswordValid) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }

            // Generate JWT token
            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
                }
            );

            return res.status(200).json({
                message: "Login successful",
                token
            });

        } catch (error) {
            console.error("Login error:", error);

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    },

    // GET LOGGED-IN USER PROFILE
    async getProfile(req, res) {
        try {
            const user = await prisma.user.findUnique({
                where: {
                    id: req.user.id
                },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    age: true,
                    role: true
                }
            });

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            return res.status(200).json({
                message: "Profile fetched successfully",
                data: user
            });

        } catch (error) {
            console.error("Profile error:", error);

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    }

};

export default authController;
