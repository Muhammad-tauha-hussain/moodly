import express from "express";
import protect from "../middleware/authMiddleware.js";

import { adminOnly } from "../middleware/adminMiddleware.js";

import { getAllUsers } from "../controllers/adminController.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/users", getAllUsers);

export default router;