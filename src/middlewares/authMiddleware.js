
import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    try {
        // Get Authorization header
        const authHeader = req.headers.authorization;

        // Check whether token exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. Token required."
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        // Check whether token is empty
        if (!token) {
            return res.status(401).json({
                message: "Access denied. Token required."
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Validate decoded user information
        if (!decoded.id || !decoded.role) {
            return res.status(401).json({
                message: "Invalid token payload"
            });
        }

        // Attach user information to request
        req.user = decoded;

        // Continue to next middleware or controller
        next();

    } catch (error) {
        // Handle expired token
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Token has expired. Please login again."
            });
        }

        // Handle invalid token
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                message: "Invalid token"
            });
        }

        console.error("Authentication error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

export default authMiddleware;
