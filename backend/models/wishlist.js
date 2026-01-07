import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    favorite: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Hal mar oo kaliya book + user
wishlistSchema.index({ userId: 1, bookId: 1 }, { unique: true });

export default mongoose.model("Wishlist", wishlistSchema);
