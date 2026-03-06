import { updatePreferences } from "../controllers/updatePreference.js";
import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
  updateProfile,
  updatePassword,
} from "../controllers/authController.js";
import  protect  from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

router.get("/me", protect, getMe);
router.put("/me", protect, updateProfile);
router.put("/change-password", protect, updatePassword);

router.put("/preferences", protect, updatePreferences);

export default router;

