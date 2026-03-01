/**
 * Authorization Middleware
 * Restricts access based on user roles
 */

/**
 * Middleware to authorize user based on roles
 * @param {...string} roles - Roles allowed to access the route
 * @returns {Function} Express middleware function
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    // Check if user is authenticated (should be set by auth middleware)
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Access denied.',
      });
    }

    // Check if user's role is in the allowed roles
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. ${roles.join(' or ')} role required.`,
      });
    }

    next();
  };
};

module.exports = authorize;
