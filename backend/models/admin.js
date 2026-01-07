import mongoose from "mongoose";

// ===== Book Model =====
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: true },
  description: String,
  cover: String, // image filename
  pdf: String,   // pdf filename
  createdAt: { type: Date, default: Date.now },
});
const Book = mongoose.model("Book", bookSchema);

// ===== User Model =====
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, default: "user" },
  createdAt: { type: Date, default: Date.now },
});
const User = mongoose.model("User", userSchema);

// ===== Discussion Model =====
const discussionSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  messages: [
    { user: String, text: String, date: { type: Date, default: Date.now } }
  ],
  createdAt: { type: Date, default: Date.now },
});
const Discussion = mongoose.model("Discussion", discussionSchema);

export { Book, User, Discussion };
