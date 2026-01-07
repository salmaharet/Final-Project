import mongoose from "mongoose";
import Wishlist from "../models/wishlist.js";

/* =========================
   TOGGLE FAVORITE
========================= */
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
      // toggle
      existing.favorite = !existing.favorite;
      await existing.save();
      return res.json({ favorite: existing.favorite });
    }

    // create new favorite
    const fav = await Wishlist.create({
      userId,
      bookId,
      favorite: true,
    });

    return res.json({ favorite: fav.favorite });
  } catch (error) {
    return res.status(500).json({ message: "Favorite error", error });
  }
};

/* =========================
   GET FAVORITE STATUS
========================= */
export const getFavoriteStatus = async (req, res) => {
  try {
    const { userId, bookId } = req.params;

    const fav = await Wishlist.findOne({ userId, bookId });
    return res.json({ favorite: fav ? fav.favorite : false });
  } catch (error) {
    return res.status(500).json({ message: "Status error", error });
  }
};

/* =========================
   GET USER WISHLIST
========================= */
export const getUserWishlist = async (req, res) => {
  try {
    const { userId } = req.params;

    const list = await Wishlist.find({
      userId,
      favorite: true,
    }).populate("bookId");

    return res.json(list);
  } catch (error) {
    return res.status(500).json({ message: "Wishlist error", error });
  }
};

/* =========================
   GET WISHLIST COUNT
========================= */
export const getWishlistCount = async (req, res) => {
  try {
    const { userId } = req.params;

    const count = await Wishlist.countDocuments({
      userId,
      favorite: true,
    });

    return res.json({ count });
  } catch (error) {
    return res.status(500).json({ message: "Wishlist count error", error });
  }
};
