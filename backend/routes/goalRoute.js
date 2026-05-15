// server/routes/goalRoute.js
import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createGoal,
  getGoals,
  getGoalById,
  updateGoal,
  deleteGoal,
  updateGoalProgress,
} from "../controllers/goalController.js";

const router = express.Router();

// All goal routes require authentication
router.use(protect);

router.route("/")
  .get(getGoals)      // GET  /api/goals?completed=false&category=health
  .post(createGoal);  // POST /api/goals

router.route("/:id")
  .get(getGoalById)   // GET    /api/goals/:id
  .put(updateGoal)    // PUT    /api/goals/:id
  .delete(deleteGoal);// DELETE /api/goals/:id

router.patch("/:id/progress", updateGoalProgress); // PATCH /api/goals/:id/progress

export default router;