import express from "express";
import {
  toggleFavorite,
  getFavoriteStatus,
  getUserWishlist,
  getWishlistCount,
} from "../controllers/wishlistController.js";

const router = express.Router();

router.post("/favorite", toggleFavorite);
router.get("/status/:userId/:bookId", getFavoriteStatus);
router.get("/wishlist/:userId", getUserWishlist);
router.get("/count/:userId", getWishlistCount);

export default router;
