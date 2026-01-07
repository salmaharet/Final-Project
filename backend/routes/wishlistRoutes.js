import express from "express";
import {
  toggleFavorite,
  getFavoriteStatus,
  getUserWishlist,
  getWishlistCount,
} from "../controllers/wishlistController.js";

const router = express.Router();

// toggle favorite
router.post("/favorite", toggleFavorite);

// get favorite status
router.get("/status/:userId/:bookId", getFavoriteStatus);

// get user's wishlist
router.get("/:userId", getUserWishlist);

// get wishlist count
router.get("/count/:userId", getWishlistCount);

export default router;
