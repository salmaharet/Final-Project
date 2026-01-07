import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  getBooks, addBook, updateBook, deleteBook,
 
} from "../controllers/adminControllers.js";

const router = express.Router();

// ===== Setup absolute path for uploads =====
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOADS_FOLDER = path.join(__dirname, "../uploads");

// Ensure uploads folder exists
if (!fs.existsSync(UPLOADS_FOLDER)) {
  fs.mkdirSync(UPLOADS_FOLDER, { recursive: true });
  console.log("✅ uploads folder created");
}

// ===== Multer config for cover + PDF =====
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_FOLDER);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });
const uploadBookFiles = upload.fields([
  { name: "cover", maxCount: 1 },
  { name: "pdf", maxCount: 1 },
]);

// ===== Books =====
router.get("/books", getBooks);
router.post("/books", uploadBookFiles, addBook);
router.put("/books/:id", uploadBookFiles, updateBook); // if updating files too
router.delete("/books/:id", deleteBook);



export default router;
