import { useState } from "react";
import { Menu, X, User, LogOut, BookOpen, Library, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

const DashboardNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navItems = [
    { name: "Reading Progress", link: "/dashboard/progress", icon: <BookOpen size={18} /> },
    { name: "My Books", link: "/dashboard/my-books", icon: <Library size={18} /> },
    { name: "Discussions", link: "/dashboard/discussions", icon: <MessageSquare size={18} /> },
  ];

  return (
    <>
      {/* TOP NAV */}
      <header className="w-full bg-white shadow fixed top-0 left-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LOGO */}
          <h2 className="text-xl font-bold text-indigo-700">BookVerse Dashboard</h2>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
              >
                {item.icon}
                {item.name}
              </Link>
            ))}

            {/* Profile Avatar */}
            <div className="relative">
              <img
                src="https://i.pravatar.cc/40"
                alt="profile"
                className="w-10 h-10 rounded-full cursor-pointer border"
                onClick={() => setProfileOpen(!profileOpen)}
              />

              {/* Profile Popup */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-xl p-4 border">
                  <p className="font-semibold mb-2 text-gray-800">Your Profile</p>

                  <Link
                    to="/profile"
                    className="flex items-center gap-2 py-2 text-gray-700 hover:text-indigo-600 transition"
                  >
                    <User size={18} /> View Profile
                  </Link>

                  <button
                    className="flex items-center gap-2 py-2 text-red-500 hover:text-red-600 transition w-full"
                    onClick={() => console.log("Logout clicked")}
                  >
                    <LogOut size={18} /> Logout
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      {/* MOBILE SIDEBAR */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 md:hidden">
          <div className="w-72 bg-white h-full shadow-lg p-6 relative">
            <button
              className="absolute top-4 right-4"
              onClick={() => setMobileOpen(false)}
            >
              <X size={22} />
            </button>

            <h3 className="text-xl font-bold text-indigo-700 mb-6">Dashboard Menu</h3>

            <nav className="flex flex-col space-y-4">
              {navItems.map((item, idx) => (
                <Link
                  key={idx}
                  to={item.link}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}

              {/* Mobile Profile */}
              <button
                onClick={() => {
                  setProfileOpen(true);
                  setMobileOpen(false);
                }}
                className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
              >
                <User size={18} /> View Profile
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default DashboardNavbar;
