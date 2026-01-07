import React from "react";

const ProfilePopup = () => {
  return (
    <div className="absolute right-6 top-16 bg-white shadow-lg rounded-lg w-48 p-4 z-50">
      <p className="font-medium">Admin</p>
      <p className="text-sm text-gray-500 mb-3">admin@bookverse.com</p>

      <button className="w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
        Logout
      </button>
    </div>
  );
};

export default ProfilePopup;
