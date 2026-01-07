import mongoose from "mongoose";

const ProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "Auth", required: true, index: true },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true, index: true },
    currentPage: { type: Number, default: 1, min: 1 },
    totalPages: { type: Number, required: true, min: 1 },
    progress: { type: Number, default: 0, min: 0, max: 100 },
  },
  { timestamps: true }
);

// ✅ prevent duplicates: one user + one book
ProgressSchema.index({ userId: 1, bookId: 1 }, { unique: true });

export default mongoose.model("Progress", ProgressSchema);
