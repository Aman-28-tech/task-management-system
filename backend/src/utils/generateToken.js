const jwt = require("jsonwebtoken");

// Generate JWT Token
// Payload contains user id and role
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d", // Token expires in 7 days
  });
};

module.exports = generateToken;
