import express from "express";
import multer from "multer";
import { getProfile, updateProfile } from "../controllers/profileControllers.js";
import { protect } from "../middlewares/profileMiddleware.js";

const router = express.Router();

// Multer setup for avatar upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Protected profile routes
router.get("/", protect, getProfile);
router.put("/", protect, upload.single("avatar"), updateProfile);

export default router;
