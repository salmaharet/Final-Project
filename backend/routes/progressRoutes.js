import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { getUserProgress, getProgressByBook, updateProgress } from "../controllers/progressControllers.js";

const router = express.Router();

// GET: all progress for a user
router.get("/:userId", protect, getUserProgress);

// GET: progress for a specific book
router.get("/:userId/:bookId", protect, getProgressByBook);

// POST: update/create progress
router.post("/update", protect, updateProgress);

export default router;
