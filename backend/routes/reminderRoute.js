import express from "express";
import protect from "../middleware/authMiddleware.js";
import { createReminder, getReminders } from "../controllers/reminderController.js";

const router = express.Router();

router.post("/", protect, createReminder);
router.get("/", protect, getReminders);

export default router;
