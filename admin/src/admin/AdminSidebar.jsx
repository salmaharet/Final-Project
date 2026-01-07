import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BookPlus,
  LibraryBig,
  Users,
 
} from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
     { path: "/admin/addbook", label: "Add Book", icon: BookPlus },
    { path: "/admin/booklist", label: "Book List", icon: LibraryBig },
    { path: "/admin/users", label: "Users", icon: Users },

  ];

  return (
    <aside
      className={`${
        isOpen ? "w-60" : "w-20"
      } h-screen bg-gradient-to-b from-indigo-700 to-purple-600 text-white flex flex-col transition-all duration-300`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <h2 className={`text-lg font-semibold ${!isOpen && "hidden"}`}>
          BookVerse Admin
        </h2>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-white/20 hover:bg-white/30 p-2 rounded-lg"
        >
          ☰
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 mt-4">
        {menuItems.map(({ path, label, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={`flex items-center gap-3 px-5 py-3 text-sm font-medium transition 
              ${
                location.pathname === path
                  ? "bg-white/20 shadow-inner"
                  : "hover:bg-white/10"
              }`}
          >
            <Icon className="w-5 h-5" />
            {isOpen && <span>{label}</span>}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 text-center text-xs opacity-70 border-t border-white/20">
        {isOpen ? "© 2025 BookVerse" : "©"}
      </div>
    </aside>
  );
}
