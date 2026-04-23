import { Book } from "../models/admin.js";

// ===== GET ALL BOOKS =====
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// ===== ADD BOOK (FIXED + SAFE FILE PATHS) =====
export const addBook = async (req, res) => {
  try {
    const { title, author, category, description } = req.body;

    const coverFile = req.files?.cover?.[0];
    const pdfFile = req.files?.pdf?.[0];

    if (!coverFile) {
      return res.status(400).json({ msg: "Book cover is required" });
    }

    if (!pdfFile) {
      return res.status(400).json({ msg: "PDF file is required" });
    }

    const book = new Book({
      title,
      author,
      category,
      description,

      // IMPORTANT: store full accessible URL
      cover: `/uploads/${coverFile.filename}`,
      pdf: `/uploads/${pdfFile.filename}`,
    });

    await book.save();

    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ===== UPDATE BOOK =====
export const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!book) {
      return res.status(404).json({ msg: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// ===== DELETE BOOK =====
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ msg: "Book not found" });
    }

    res.json({ msg: "Book deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};