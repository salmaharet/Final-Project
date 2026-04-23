import mongoose from "mongoose";
import Progress from "../models/progress.js";

// GET: all progress for a user
export const getUserProgress = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const result = await Progress.find({ userId }).sort({ updatedAt: -1 });
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ message: "Error fetching progress", error });
  }
};

// GET: progress for a specific book
export const getProgressByBook = async (req, res) => {
  try {
    const { userId, bookId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ message: "Invalid userId or bookId" });
    }

    const progress = await Progress.findOne({ userId, bookId });
    if (!progress) return res.json({ currentPage: 1, totalPages: 0, progress: 0 });

    return res.json(progress);
  } catch (error) {
    return res.status(500).json({ message: "Error fetching progress", error });
  }
};

// UPDATE or CREATE progress (upsert)
export const updateProgress = async (req, res) => {
  try {
    const { userId, bookId, currentPage, totalPages } = req.body;

    if (!userId || !bookId) {
      return res.status(400).json({ message: "userId and bookId are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ message: "Invalid userId or bookId" });
    }

    // safe numbers
    const tp = Math.max(Number(totalPages || 1), 1);
    const cp = Math.min(Math.max(Number(currentPage || 1), 1), tp);
    const percent = Math.min(100, Math.max(0, Math.round((cp / tp) * 100)));

    const progress = await Progress.findOneAndUpdate(
      { userId, bookId },
      { $set: { currentPage: cp, totalPages: tp, progress: percent } },
      { new: true, upsert: true }
    );

    return res.json(progress);
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({
        message: "Duplicate progress record exists. Remove duplicates in DB.",
        error,
      });
    }
    return res.status(500).json({ message: "Error updating progress", error });
  }
};
