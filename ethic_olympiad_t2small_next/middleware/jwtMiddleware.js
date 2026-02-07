// middlewares/jwtMiddleware.js

const jwt = require("jsonwebtoken");
const { User } = require("../models");

async function jwtMiddleware(req, res, next) {
  try {
    const token = req.header("Authorization");

    if (!token) {
      return res.status(401).json({
        message: "Access denied. No token provided.",
      });
    }

    const decoded = jwt.verify(token, "ACCESS_TOKEN_SECRET");
    const userId = decoded.userId;
    const user = await User.findOne({ where: { id: userId } });
    if (!user) {
      return res.status(400).json({
        message: "User not found!",
      });
    }
    req.user = user;
    req.userId = userId;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token provided!",
      error: error,
    });
  }
}

module.exports = jwtMiddleware;
