// Middleware to restrict access to specific roles
// Usage: router.delete('/', protect, authorizeRoles('admin'), deleteUser)
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    // req.user is set by the protect middleware
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `User role '${req.user ? req.user.role : "undefined"}' is not authorized to access this route`,
      });
    }
    next();
  };
};

module.exports = { authorizeRoles };
