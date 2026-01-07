import React, { useRef, useState } from "react";
import { Upload, Save } from "lucide-react";
import toast from "react-hot-toast";

const API = "http://localhost:5000";

const CATEGORIES = ["Fiction", "Education", "Islamic", "Self Help", "Science"];

export default function AddBook() {
  const coverInputRef = useRef(null);
  const pdfInputRef = useRef(null);

  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    totalPages: "", // ✅ add (MyBooks uses totalPages)
  });

  const [coverFile, setCoverFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "cover" && files && files[0]) {
      setCoverFile(files[0]);
      setCoverPreview(URL.createObjectURL(files[0]));
      return;
    }

    if (name === "pdf" && files && files[0]) {
      setPdfFile(files[0]);
      return;
    }

    setBook((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setBook({ title: "", author: "", category: "", description: "", totalPages: "" });
    setCoverFile(null);
    setPdfFile(null);
    setCoverPreview(null);

    // ✅ reset native file inputs
    if (coverInputRef.current) coverInputRef.current.value = "";
    if (pdfInputRef.current) pdfInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!coverFile) return toast.error("⚠️ Please upload a book cover!");
    if (!pdfFile) return toast.error("⚠️ Please upload the PDF file!");

    const formData = new FormData();
    formData.append("title", book.title);
    formData.append("author", book.author);
    formData.append("category", book.category);
    formData.append("description", book.description);

    // ✅ totalPages optional but recommended
    if (book.totalPages) formData.append("totalPages", String(book.totalPages));

    formData.append("cover", coverFile);
    formData.append("pdf", pdfFile);

    try {
      const res = await fetch(`${API}/api/admin/books`, {
        method: "POST",
        body: formData,
        credentials: "include", // ✅ haddii auth cookie jirto
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("📚 Book added successfully!");
        resetForm();

        // ✅ Tell MyBooks to refresh immediately
        window.dispatchEvent(new CustomEvent("books:changed"));
      } else {
        toast.error(data.msg || data.message || "❌ Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("⚠️ Server error");
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-indigo-50 to-purple-50 min-h-screen p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">📘 Add New Book</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Cover Upload */}
          <div className="md:col-span-2 flex flex-col items-center">
            <label className="w-40 h-40 border-2 border-dashed border-indigo-300 rounded-xl flex flex-col justify-center items-center cursor-pointer hover:bg-indigo-50 transition relative">
              {coverPreview ? (
                <img
                  src={coverPreview}
                  alt="Cover Preview"
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                <>
                  <Upload className="text-indigo-400 mb-2" size={24} />
                  <span className="text-gray-500 text-sm">Upload Book Cover</span>
                </>
              )}

              <input
                ref={coverInputRef}
                type="file"
                name="cover"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
              />
            </label>
          </div>

          {/* PDF Upload */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">Upload PDF</label>
            <input
              ref={pdfInputRef}
              type="file"
              name="pdf"
              accept="application/pdf"
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={book.title}
              onChange={handleChange}
              placeholder="Book title"
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          {/* Author */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Author</label>
            <input
              type="text"
              name="author"
              value={book.author}
              onChange={handleChange}
              placeholder="Author name"
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Category</label>
            <select
              name="category"
              value={book.category}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            >
              <option value="">Select Category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* totalPages */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Total Pages (optional)</label>
            <input
              type="number"
              name="totalPages"
              min="1"
              value={book.totalPages}
              onChange={handleChange}
              placeholder="e.g. 150"
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">Description</label>
            <textarea
              name="description"
              value={book.description}
              onChange={handleChange}
              rows="3"
              placeholder="Write a short description..."
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none resize-none"
              required
            />
          </div>

          {/* Submit */}
          <div className="md:col-span-2 text-center mt-4">
            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg shadow hover:opacity-90 transition inline-flex items-center gap-2"
            >
              <Save size={18} /> Add Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
