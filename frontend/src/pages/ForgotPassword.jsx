import React, { useState } from "react";
import { X } from "lucide-react";
import axios from "axios";

const ForgotPassword = ({ openLogin, onClose }) => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email }
      );
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 px-4">
      <div className="bg-white/90 rounded-2xl shadow-xl p-8 w-full max-w-md relative">

        {/* X CLOSE BUTTON */}
        <button
          onClick={onClose ? onClose : openLogin}
          className="absolute top-3 right-3 text-gray-600 hover:text-red-500 transition"
        >
          <X size={22} />
        </button>

        <h2 className="text-2xl font-bold text-center mb-5 text-purple-700">
          Forgot Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Send Reset Link
          </button>

          {message && <p className="text-center text-sm text-gray-600 mt-2">{message}</p>}

        </form>

        <p
          onClick={openLogin}
          className="text-center mt-4 text-sm text-blue-600 hover:underline cursor-pointer"
        >
          Back to Login
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
