const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {

        // Check whether the user is authenticated
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        // Check whether the user's role is allowed
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access forbidden. Insufficient permissions."
            });
        }

        // Allow access if the role is authorized
        next();
    };
};

export default roleMiddleware;