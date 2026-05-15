import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createMood,
  getMoods,
  getMoodById,
  updateMood,
  deleteMood,
  getMoodStats,
} from "../controllers/moodController.js";

const router = express.Router();

// All mood routes require authentication
router.use(protect);

// ─── Static routes first (MUST be before /:id) ───────────────────────────────
router.route("/")
  .get(getMoods)       // GET  /api/mood
  .post(createMood);   // POST /api/mood

// ✅ Fix #5 — /stats explicitly before /:id so Express never confuses
//             "stats" as a dynamic :id value
router.get("/stats", getMoodStats); // GET /api/mood/stats

// ─── Dynamic :id routes last ──────────────────────────────────────────────────
router.route("/:id")
  .get(getMoodById)    // GET    /api/mood/:id
  .put(updateMood)     // PUT    /api/mood/:id
  .delete(deleteMood); // DELETE /api/mood/:id

export default router;