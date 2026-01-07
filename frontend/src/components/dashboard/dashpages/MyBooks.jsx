import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useLocation } from "react-router-dom";
import { Heart } from "lucide-react";

const API = "http://localhost:5000";

const CATEGORIES = [
  "All",
  "Education",
  "Self Help",
  "Fiction",
  "Islamic",
  "Science",
];

// axios instance
const api = axios.create({
  baseURL: API,
  withCredentials: true,
});

const MyBooks = () => {
  const userId =
    Cookies.get("userId") ||
    localStorage.getItem("userId") ||
    sessionStorage.getItem("userId");

  const location = useLocation();
  const isWishlist = location.hash === "#wishlist";

  const [books, setBooks] = useState([]);
  const [progressData, setProgressData] = useState([]);
  const [favorites, setFavorites] = useState({});
  const [activeTab, setActiveTab] = useState("All");
  const [modalBook, setModalBook] = useState(null);

  const readingIntervalRef = useRef(null);

  /* ================= LOAD BOOKS ================= */
  useEffect(() => {
    api.get("/api/admin/books").then((res) => setBooks(res.data));
  }, []);

  /* ================= LOAD PROGRESS ================= */
  useEffect(() => {
    if (!userId) return;
    api.get(`/api/progress/${userId}`).then((res) => setProgressData(res.data));
  }, [userId]);

  /* ================= LOAD FAVORITES ================= */
  useEffect(() => {
    if (!userId || books.length === 0) return;

    books.forEach((book) => {
      api
        .get(`/api/rate/status/${userId}/${book._id}`)
        .then((res) =>
          setFavorites((prev) => ({
            ...prev,
            [book._id]: res.data?.favorite || false,
          }))
        )
        .catch(() =>
          setFavorites((prev) => ({ ...prev, [book._id]: false }))
        );
    });
  }, [books, userId]);

  /* ================= HELPERS ================= */
  const findProgress = (id) =>
    progressData.find((p) => String(p.bookId) === String(id));

  const getProgress = (id) => findProgress(id)?.progress || 0;

  /* ================= ❤️ TOGGLE FAVORITE ================= */
  const toggleFavorite = async (bookId) => {
    // 🔥 optimistic UI
    setFavorites((prev) => ({ ...prev, [bookId]: !prev[bookId] }));

    try {
      const res = await api.post("/api/rate/favorite", { userId, bookId });
      const fav = res.data?.favorite ?? false;

      setFavorites((prev) => ({ ...prev, [bookId]: fav }));

      // 🔔 TELL TOPBAR TO UPDATE COUNT
      window.dispatchEvent(new Event("wishlist:changed"));
    } catch (err) {
      // rollback haddii error
      setFavorites((prev) => ({ ...prev, [bookId]: !prev[bookId] }));
    }
  };

  /* ================= FILTER ================= */
  const filteredBooks = books.filter((book) => {
    const byCategory =
      activeTab === "All" || book.category === activeTab;
    const byWishlist = isWishlist ? favorites[book._id] : true;
    return byCategory && byWishlist;
  });

  /* ================= UI ================= */
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-6">
        {isWishlist ? "❤️ My Wishlist" : "📚 My Books"}
      </h2>

      {/* CATEGORY TABS */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition
              ${
                activeTab === cat
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-600 hover:bg-purple-100"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* EMPTY STATE */}
      {filteredBooks.length === 0 && (
        <p className="text-center text-gray-500 mt-20">
          No books found 📭
        </p>
      )}

      {/* BOOK GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredBooks.map((book) => {
          const progress = getProgress(book._id);
          const isFav = favorites[book._id];

          return (
            <div
              key={book._id}
              className="bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden flex flex-col"
            >
              <div className="relative h-60">
                <img
                  src={`${API}/uploads/${book.cover}`}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />

                {/* ❤️ HEART */}
                <button
                  onClick={() => toggleFavorite(book._id)}
                  className={`absolute top-3 right-3 p-2 rounded-full transition-all
                    ${
                      isFav
                        ? "bg-red-100 text-red-600 scale-110"
                        : "bg-white/80 text-gray-400 hover:text-red-500"
                    }`}
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isFav ? "fill-red-500" : "fill-none"
                    }`}
                  />
                </button>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-semibold text-lg">{book.title}</h3>
                <p className="text-sm text-gray-500 mb-1">
                  By {book.author}
                </p>

                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded self-start mb-2">
                  {book.category}
                </span>

                <p className="text-sm text-gray-600 line-clamp-2">
                  {book.description}
                </p>

                {/* Progress */}
                <div className="w-full bg-gray-200 h-2 rounded-full mt-4">
                  <div
                    className="bg-purple-600 h-2 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-right text-xs mt-1">{progress}%</p>

                <button className="mt-4 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700">
                  Continue Reading
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyBooks;
