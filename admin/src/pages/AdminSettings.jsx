import React, { useState, useEffect } from "react";
import { Camera, Save, X } from "lucide-react";
import axios from "axios";

export default function Profile({ adminId }) {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [updated, setUpdated] = useState(null);

  // Load admin profile from backend
  useEffect(() => {
    axios.get(`http://localhost:5000/api/admin/profile/${adminId}`)
      .then(res => {
        setProfile(res.data);
        setUpdated(res.data);
      })
      .catch(err => console.error(err));
  }, [adminId]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUpdated({ ...updated, photo: reader.result, photoFile: files[0] });
      };
      reader.readAsDataURL(files[0]);
    } else {
      setUpdated({ ...updated, [name]: value });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", updated.name);
      formData.append("email", updated.email);
      formData.append("role", updated.role);
      if (updated.photoFile) formData.append("photo", updated.photoFile);

      await axios.put(
        `http://localhost:5000/api/admin/profile/${adminId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setProfile(updated);
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="flex-1 bg-gray-50 min-h-screen p-8">
      <div className="max-w-lg mx-auto bg-white shadow-sm border border-gray-100 rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Profile Settings
        </h2>

        {!isEditing ? (
          <div className="text-center">
            <div className="relative inline-block">
              <img
                src={profile.photo}
                alt="Profile"
                className="w-28 h-28 object-cover rounded-full border-4 border-orange-400 shadow-sm"
              />
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mt-4">
              {profile.name}
            </h3>
            <p className="text-gray-500">{profile.email}</p>
            <span className="inline-block mt-2 px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full">
              {profile.role}
            </span>

            <div className="mt-6">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-2 rounded-lg hover:opacity-90 transition font-medium"
              >
                Edit Profile
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-5">
            <div className="flex justify-center relative">
              <img
                src={updated.photo}
                alt="Preview"
                className="w-28 h-28 object-cover rounded-full border-4 border-orange-400"
              />
              <label className="absolute bottom-1 right-1 bg-orange-500 p-2 rounded-full cursor-pointer hover:bg-orange-600 transition">
                <Camera size={16} color="#fff" />
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={updated.name}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-orange-400 outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={updated.email}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-orange-400 outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">
                Role
              </label>
              <input
                type="text"
                name="role"
                value={updated.role}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-orange-400 outline-none"
                required
              />
            </div>

            <div className="flex justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
              >
                <X size={18} /> Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-2 rounded-lg hover:opacity-90 transition"
              >
                <Save size={18} /> Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
