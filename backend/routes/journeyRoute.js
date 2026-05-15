// server/routes/journeyRoute.js
import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createJournal,
  getJournals,
  getJournalById,
  updateJournal,
  deleteJournal,
} from "../controllers/journalController.js";

const router = express.Router();

// All journal routes require authentication
router.use(protect);

router.route("/")
  .get(getJournals)     // GET  /api/journal?page=1&limit=10&search=stress&moodTag=happy
  .post(createJournal); // POST /api/journal

router.route("/:id")
  .get(getJournalById)  // GET    /api/journal/:id
  .put(updateJournal)   // PUT    /api/journal/:id
  .delete(deleteJournal);// DELETE /api/journal/:id

export default router;