import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createJournal,
  getJournals,
  deleteJournal,
} from "../controllers/journeyController.js";
const router = express.Router();

router.post("/", protect, createJournal);
router.get("/", protect, getJournals);
router.delete("/:id", protect, deleteJournal);

export default router;
