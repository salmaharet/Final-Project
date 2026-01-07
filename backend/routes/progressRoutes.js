import express from "express";
import {
  getUserProgress,
  updateProgress,
} from "../controllers/progressControllers.js";

// ✅ import protect from authMiddleware
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// 🔐 protected routes
router.get("/:userId", protect, getUserProgress);
router.post("/update", protect, updateProgress);

export default router;
