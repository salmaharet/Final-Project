import { Book,  Discussion } from "../models/admin.js";

// ===== Books =====
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// Improved addBook for cover + PDF upload
export const addBook = async (req, res) => {
  try {
    const { title, author, category, description } = req.body;

    const cover = req.files?.cover ? req.files.cover[0].filename : null;
    const pdf = req.files?.pdf ? req.files.pdf[0].filename : null;

    if (!cover) return res.status(400).json({ msg: "Book cover is required" });
    if (!pdf) return res.status(400).json({ msg: "PDF file is required" });

    const book = new Book({ title, author, category, description, cover, pdf });
    await book.save();

    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

export const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ msg: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

export const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ msg: "Book deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

