// server/middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided. Access denied." });
    }

    const token = authHeader.replace("Bearer ", "").trim();

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        return res.status(401).json({ message: "Token expired. Please log in again." });
      }
      return res.status(401).json({ message: "Invalid token. Access denied." });
    }

    // Find user — use decoded.id (set in generateToken)
    const user = await User.findById(decoded.id).select("-password");

    if (user.isBanned) {
  return res.status(403).json({ message: "Your account has been suspended." });
}

    if (!user) {
      return res.status(401).json({ message: "User no longer exists." });
    }

    req.user = user;
    next();

  } catch (err) {
    console.error("[AUTH MIDDLEWARE ERROR]", err.message);
    res.status(500).json({ message: "Authentication error. Please try again." });
  }
};

export default protect;