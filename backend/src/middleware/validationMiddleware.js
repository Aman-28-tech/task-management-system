const { validationResult } = require("express-validator");

// Generic middleware to catch validation errors and return structured 400 responses
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
      // Clean fallback message for frontend displaying
      message: errors.array()[0].msg,
    });
  }
  next();
};

module.exports = { validateRequest };
