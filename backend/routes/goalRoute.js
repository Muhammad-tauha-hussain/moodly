import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createGoal,
  getGoals,
  updateGoal,
} from "../controllers/goalController.js";

const router = express.Router();

router.post("/", protect, createGoal);
router.get("/", protect, getGoals);
router.put("/:id", protect, updateGoal);

export default router;
