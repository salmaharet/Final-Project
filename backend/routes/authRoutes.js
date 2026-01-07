import express from "express";
import { signup, login, forgotPassword, resetPassword  , getAllUsers,
  deleteUser,} from "../controllers/authControllers.js";
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
// GET all users
router.get("/users", getAllUsers);

// DELETE user
router.delete("/users/:id", deleteUser);

export default router;
