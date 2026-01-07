import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const API_URL = "http://localhost:5000";

  // Fetch books from backend
  const fetchBooks = async () => {
    try {
      const res = await fetch(`${API_URL}/api/admin/books`);
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error(err);
      toast.error("⚠️ Could not fetch books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Delete a book
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      const res = await fetch(`${API_URL}/api/admin/books/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.msg || "Book deleted");
        setBooks(books.filter((b) => b._id !== id));
      } else {
        toast.error(data.msg || "Error deleting book");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-8">
      <h2 className="text-3xl font-bold mb-6 text-center">📚 Book List</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book._id}
            className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col"
          >
            {/* Cover Image */}
            <img
              src={`${API_URL}/uploads/${book.cover}`}
              alt={book.title}
              className="w-full h-48 object-cover"
            />

            {/* Book Info */}
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="text-xl font-semibold mb-1">{book.title}</h3>
              <p className="text-gray-600 mb-1">Author: {book.author}</p>
              <p className="text-gray-500 mb-2 text-sm">Category: {book.category}</p>
              <p className="text-gray-700 flex-1">{book.description}</p>

              {/* PDF + Delete */}
              <div className="mt-4 flex justify-between items-center">
                {book.pdf && (
                  <a
                    href={`${API_URL}/uploads/${book.pdf}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline text-sm"
                  >
                    📄 View PDF
                  </a>
                )}
                <button
                  onClick={() => handleDelete(book._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:opacity-90 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {books.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">
            No books found.
          </p>
        )}
      </div>
    </div>
  );
}
