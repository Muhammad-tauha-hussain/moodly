// server/routes/reminderRoute.js
import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createReminder,
  getReminders,
  getReminderById,
  updateReminder,
  deleteReminder,
  toggleReminder,
} from "../controllers/reminderController.js";

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getReminders)      // GET  /api/reminders?isActive=true&repeat=daily
  .post(createReminder);  // POST /api/reminders

router.route("/:id")
  .get(getReminderById)   // GET    /api/reminders/:id
  .put(updateReminder)    // PUT    /api/reminders/:id
  .delete(deleteReminder);// DELETE /api/reminders/:id

router.patch("/:id/toggle", toggleReminder); // PATCH /api/reminders/:id/toggle

export default router;