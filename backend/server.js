import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";





dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes); // ✅ admin routes 
app.use("/api/profile", profileRoutes);
// upload image 
app.use("/uploads", express.static("uploads"));
app.use("/api/progress", progressRoutes);
app.use("/api/rate", wishlistRoutes);



// Root
app.get("/", (req, res) => res.send("Backend running..."));

// Server
app.listen(5000, () =>
  console.log("✅ Backend running on http://localhost:5000")
);
