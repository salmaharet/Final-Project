import React, { useState } from "react";
import { Eye, EyeOff, Lock, Loader2 } from "lucide-react";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setMsg("Passwords do not match!");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setMsg("Password updated successfully!");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 to-purple-700 p-6">
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-xl shadow-xl w-full max-w-md text-white">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Reset Password
        </h2>

        {msg && (
          <div className="mb-4 bg-white/20 p-3 rounded text-center">
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* New Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-white/70" size={20} />
            <input
              type={showPass ? "text" : "password"}
              required
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-10 p-3 rounded-lg bg-white/20 text-white placeholder-white/70 outline-none focus:bg-white/30"
            />
            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-3 cursor-pointer text-white/70"
            >
              {showPass ? <EyeOff /> : <Eye />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-white/70" size={20} />
            <input
              type={showConfirm ? "text" : "password"}
              required
              placeholder="Confirm password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full pl-10 pr-10 p-3 rounded-lg bg-white/20 text-white placeholder-white/70 outline-none focus:bg-white/30"
            />
            <span
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-3 cursor-pointer text-white/70"
            >
              {showConfirm ? <EyeOff /> : <Eye />}
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 font-semibold flex justify-center items-center"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
