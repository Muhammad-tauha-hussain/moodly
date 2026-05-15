import express from "express";
import upload from "../middleware/upload.js";
import protect from "../middleware/authMiddleware.js";
import {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
  updateProfile,
  updatePassword,
  deleteAccount,
} from "../controllers/authController.js";
import { updatePreferences } from "../controllers/updatePreference.js";

const router = express.Router();

// ─── Public routes ────────────────────────────────────────────────────────────
router.post("/register", registerUser);
router.post("/login", loginUser);

// ─── Protected routes ─────────────────────────────────────────────────────────
router.post("/logout", protect, logoutUser);
router.get("/me", protect, getMe);
router.put("/profile", protect, upload.single("avatar"), updateProfile);
router.put("/password", protect, updatePassword);
router.put("/preferences", protect, updatePreferences);
router.delete("/account", protect, deleteAccount);

export default router;
