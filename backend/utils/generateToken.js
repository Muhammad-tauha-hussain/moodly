// server/utils/generateToken.js
import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET === "secret") {
    throw new Error("JWT_SECRET is not set or is too weak. Please set a strong secret in .env");
  }

  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
};

export default generateToken;