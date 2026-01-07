import React, { useState } from "react";
import { X } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LoginModal = ({ onClose, openSignup }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData,
        { withCredentials: true }
      );

      localStorage.setItem("token", res.data.token);
      onClose(); // ✅ logic unchanged
      navigate("/dashboard/my-books");
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="fixed inset-0 z-[999999] flex justify-center items-center px-4">
      {/* ✅ Overlay (click = close) */}
      <div
        className="absolute inset-0 z-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* ✅ Modal box */}
      <div className="relative z-10 bg-white/90 rounded-2xl shadow-xl p-8 w-full max-w-md">
        {/* ✅ X CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-2 rounded-full hover:bg-black/5 text-gray-600 hover:text-red-500 transition"
          aria-label="Close"
        >
          <X size={22} />
        </button>

        <h2 className="text-2xl font-bold text-center mb-5 text-purple-700">
          Login
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="flex flex-col">
            <label className="text-gray-700 mb-1">Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="text-gray-700 mb-1">Password</label>
            <input
              name="password"
              type="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          {/* Forgot Password */}
          <p
            onClick={() => {
              onClose();
              navigate("/forgot-password");
            }}
            className="text-right text-sm text-purple-600 hover:underline cursor-pointer"
          >
            Forgot Password?
          </p>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Login
          </button>

          {message && (
            <p className="text-center text-sm text-red-600 mt-2">{message}</p>
          )}

          {/* Sign Up Link */}
          <p className="text-center text-sm text-gray-700 mt-2">
            Don't have an account?{" "}
            <span
              className="text-blue-600 hover:underline cursor-pointer"
              onClick={() => {
                onClose();
                openSignup();
              }}
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
