import React, { useEffect, useRef, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { ChevronDown, User, Heart, LogOut } from "lucide-react";
import Cookies from "js-cookie";
import axios from "axios";

const API = "http://localhost:5000";

const api = axios.create({
  baseURL: API,
  withCredentials: true,
});

const Topbar = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const userId =
    Cookies.get("userId") ||
    localStorage.getItem("userId") ||
    sessionStorage.getItem("userId");

  const [wishlistCount, setWishlistCount] = useState(0);

  const [me, setMe] = useState({
    name: "User",
    avatar: "",
  });

  /* ================= CLOSE DROPDOWN ================= */
  useEffect(() => {
    const onDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  /* ================= PROFILE ================= */
  useEffect(() => {
    api
      .get("/api/profile")
      .then((res) => {
        const data = res.data || {};
        setMe({
          name: data?.name || "User",
          avatar: data?.avatar
            ? `${API}/uploads/${data.avatar}`
            : "https://cdn-icons-png.flaticon.com/512/847/847969.png",
        });
      })
      .catch(() => {});
  }, []);

  /* ================= WISHLIST COUNT ================= */
  useEffect(() => {
    if (!userId) return;

    const loadCount = () => {
      api
        .get(`/api/rate/count/${userId}`)
        .then((res) => setWishlistCount(res.data.count || 0))
        .catch(() => setWishlistCount(0));
    };

    loadCount();

    // 🔄 update marka wishlist isbeddelo
    window.addEventListener("wishlist:changed", loadCount);
    return () =>
      window.removeEventListener("wishlist:changed", loadCount);
  }, [userId]);

  const linkClasses = ({ isActive }) =>
    `relative px-4 py-1.5 rounded-lg text-sm font-semibold transition
     ${
       isActive
         ? "text-white bg-white/20"
         : "text-white/85 hover:bg-white/10"
     }`;

  const goWishlistInsideMyBooks = () => {
    setOpen(false);
    navigate("/dashboard/my-books#wishlist");
  };

  const logout = () => {
    Cookies.remove("token");
    Cookies.remove("userId");
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <div className="h-16 bg-gradient-to-r from-purple-600 to-indigo-600 px-6 flex items-center justify-between shadow">
      {/* LEFT */}
      <h1 className="text-white font-extrabold text-lg">BookVerse</h1>

      {/* CENTER */}
      <NavLink to="/dashboard/my-books" className={linkClasses}>
        Books
        {wishlistCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
            {wishlistCount}
          </span>
        )}
      </NavLink>

      {/* RIGHT */}
      <div className="relative flex items-center" ref={dropdownRef}>
        <button
          onClick={() => navigate("/dashboard/profile")}
          className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-white/10"
        >
          <img
            src={me.avatar}
            className="w-9 h-9 rounded-full border border-white/40"
            alt="avatar"
          />
          <span className="text-white font-semibold">{me.name}</span>
        </button>

        <button
          onClick={() => setOpen((v) => !v)}
          className="ml-2 p-1 rounded hover:bg-white/10"
        >
          <ChevronDown className="text-white" size={18} />
        </button>

        {open && (
          <div className="absolute right-0 top-14 w-52 bg-black/90 rounded-xl shadow py-2">
            <button
              onClick={() => navigate("/dashboard/profile")}
              className="w-full px-4 py-2 text-white flex gap-2 hover:bg-white/10"
            >
              <User size={16} /> Profile
            </button>

            <button
              onClick={goWishlistInsideMyBooks}
              className="w-full px-4 py-2 text-white flex gap-2 hover:bg-white/10"
            >
              <Heart size={16} /> Wishlist ({wishlistCount})
            </button>

            <div className="h-px bg-white/10 my-1" />

            <button
              onClick={logout}
              className="w-full px-4 py-2 text-white flex gap-2 hover:bg-white/10"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Topbar;
