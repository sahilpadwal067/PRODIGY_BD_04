const adminController = {

    // ADMIN DASHBOARD
    getDashboard(req, res) {
        return res.status(200).json({
            message: "Welcome to Admin Dashboard",
            admin: {
                id: req.user.id,
                role: req.user.role
            }
        });
    }

};

export default adminController;