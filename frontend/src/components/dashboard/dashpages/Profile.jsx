import React, { useEffect, useState } from "react";
import { Edit, Save, X, Camera } from "lucide-react";

const API = "http://localhost:5000";

const Profile = ({ isOpen = true, onClose }) => {
  // haddii onClose jiro -> modal, haddii kale -> page
  const isModal = typeof onClose === "function";

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState({
    bio: "",
    phone: "",
    avatar: null,
  });

  const token = localStorage.getItem("token");

  /* =========================
     FETCH PROFILE
  ========================= */
  useEffect(() => {
    if (isModal && !isOpen) return;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API}/api/profile`, {
          method: "GET",
          credentials: "include",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        const data = await res.json();
        setProfile(data);
        setFormData({
          bio: data?.bio || "",
          phone: data?.phone || "",
          avatar: null,
        });
      } catch (err) {
        console.error("Profile fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isModal, isOpen, token]);

  /* =========================
     INPUT HANDLERS
  ========================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setFormData((p) => ({ ...p, avatar: file }));
  };

  /* =========================
     SAVE PROFILE
  ========================= */
  const handleSave = async () => {
    try {
      const data = new FormData();
      data.append("bio", formData.bio);
      data.append("phone", formData.phone);
      if (formData.avatar) data.append("avatar", formData.avatar);

      const res = await fetch(`${API}/api/profile`, {
        method: "PUT",
        credentials: "include",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: data,
      });

      const updated = await res.json();
      setProfile(updated);
      setEditing(false);
      setFormData((p) => ({ ...p, avatar: null }));
      alert("✅ Profile updated successfully");
    } catch (err) {
      console.error("Profile save error:", err);
      alert("❌ Failed to update profile");
    }
  };

  const closeAll = () => {
    setEditing(false);
    if (isModal) onClose();
  };

  if (isModal && !isOpen) return null;

  /* =========================
     LOADING
  ========================= */
  if (loading) {
    const loader = (
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">
        Loading profile...
      </div>
    );
    return isModal ? (
      <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 px-3">
        {loader}
      </div>
    ) : (
      <p className="text-center mt-10">Loading profile...</p>
    );
  }

  if (!profile) {
    return <p className="text-center mt-10">Failed to load profile</p>;
  }

  /* =========================
     DATA
  ========================= */
  const name = profile.userId?.name || "User";
  // Email still shown in header; removed from lower section per request
  const email = profile.userId?.email || "";

  const avatarSrc = formData.avatar
    ? URL.createObjectURL(formData.avatar)
    : profile.avatar
    ? `${API}/uploads/${profile.avatar}`
    : "https://cdn-icons-png.flaticon.com/512/847/847969.png";

  /* =========================
     UI
  ========================= */
  const content = (
    <div className="bg-slate-50 rounded-2xl overflow-hidden">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="px-6 pt-10 pb-20 relative">
          <div className="flex items-end justify-between gap-3">
            <div className="text-white">
              <p className="text-sm opacity-90">My Profile</p>
              <h1 className="text-2xl sm:text-3xl font-extrabold">{name}</h1>
              <p className="text-white/90 mt-1 text-sm">{email}</p>
            </div>
            {/* ✅ Edit button removed from header (moved down) */}
          </div>

          {/* AVATAR */}
          <div className="absolute -bottom-12 left-6">
            <div className="relative">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white p-1.5 shadow-xl">
                <img
                  src={avatarSrc}
                  alt="avatar"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              {editing && (
                <label className="absolute bottom-1 right-1 bg-purple-600 p-2 rounded-full cursor-pointer hover:bg-purple-700 transition shadow">
                  <Camera size={16} color="#fff" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="px-6 -mt-6 pb-8">
        <div className="bg-white rounded-3xl shadow-xl p-7 mt-10 border border-slate-100">
          <h3 className="text-lg font-extrabold mb-4 text-slate-900">
            Profile Information
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-500">Bio</label>
              {editing ? (
                <input
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  placeholder="Write something about yourself..."
                />
              ) : (
                <p className="mt-1 text-slate-800">{profile.bio || "-"}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-500">
                Phone
              </label>
              {editing ? (
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  placeholder="Phone number"
                />
              ) : (
                <p className="mt-1 text-slate-800">{profile.phone || "-"}</p>
              )}
            </div>

            {/* ✅ Email removed from lower section */}
          </div>

          {/* ✅ Buttons moved DOWN */}
          <div className="pt-6 flex gap-2 justify-end">
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2.5 rounded-xl font-extrabold shadow hover:opacity-95 transition"
              >
                <span className="inline-flex items-center gap-2">
                  <Edit size={18} /> Edit Profile
                </span>
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2.5 rounded-xl font-extrabold shadow hover:opacity-95 transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <Save size={18} /> Save
                  </span>
                </button>

                <button
                  onClick={() => setEditing(false)}
                  className="bg-slate-200 text-slate-900 px-5 py-2.5 rounded-xl font-extrabold hover:bg-slate-300 transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <X size={18} /> Cancel
                  </span>
                </button>
              </>
            )}
          </div>
        </div>

        {isModal && (
          <button
            onClick={closeAll}
            className="w-full mt-4 bg-blue-600 text-white py-2.5 rounded-xl font-bold hover:bg-blue-700"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );

  /* =========================
     RENDER
  ========================= */
  if (isModal) {
    return (
      <div className="fixed inset-0 flex justify-center items-center bg-black/40 backdrop-blur-sm z-50 px-3">
        <div className="w-full max-w-md relative">{content}</div>
      </div>
    );
  }

  // ✅ Page mode: narrower width + centered
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">{content}</div>
    </div>
  );
};

export default Profile;
