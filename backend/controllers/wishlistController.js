import mongoose from "mongoose";
import Wishlist from "../models/wishlist.js";

/* ================= TOGGLE FAVORITE ================= */
export const toggleFavorite = async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    if (!userId || !bookId) {
      return res.status(400).json({ message: "userId & bookId required" });
    }

    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(bookId)
    ) {
      return res.status(400).json({ message: "Invalid IDs" });
    }

    const existing = await Wishlist.findOne({ userId, bookId });

    if (existing) {
      existing.favorite = !existing.favorite;
      await existing.save();
      return res.json({ favorite: existing.favorite });
    }

    const fav = await Wishlist.create({
      userId,
      bookId,
      favorite: true,
    });

    return res.json({ favorite: true });
  } catch (error) {
    res.status(500).json({ message: "Favorite error" });
  }
};

/* ================= FAVORITE STATUS ================= */
export const getFavoriteStatus = async (req, res) => {
  const { userId, bookId } = req.params;
  const fav = await Wishlist.findOne({ userId, bookId });
  res.json({ favorite: fav ? fav.favorite : false });
};

/* ================= USER WISHLIST ================= */
export const getUserWishlist = async (req, res) => {
  const { userId } = req.params;

  const list = await Wishlist.find({
    userId,
    favorite: true,
  }).populate("bookId");

  res.json(list);
};

/* ================= WISHLIST COUNT ================= */
export const getWishlistCount = async (req, res) => {
  const { userId } = req.params;

  const count = await Wishlist.countDocuments({
    userId,
    favorite: true,
  });

  res.json({ count });
};
