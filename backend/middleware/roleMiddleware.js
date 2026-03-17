// Role-based access control middleware

export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to access this route',
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Role '${req.user.role}' is not authorized to access this route`,
            });
        }

        next();
    };
};

// Check if user is admin
export const isAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Admin access required',
        });
    }
    next();
};

// Check if user is service manager or admin
export const isServiceManager = (req, res, next) => {
    if (!req.user || !['admin', 'service_manager'].includes(req.user.role)) {
        return res.status(403).json({
            success: false,
            message: 'Service manager access required',
        });
    }
    next();
};

// Check if user is customer or has higher privileges
export const isCustomer = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required',
        });
    }
    next();
};

export default authorize;
