import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createMood,
  getMoods,
  deleteMood,
} from "../controllers/moodController.js";

const router = express.Router();

router.post("/", protect, createMood);
router.get("/", protect, getMoods);
router.delete("/:id", protect, deleteMood);

export default router;
