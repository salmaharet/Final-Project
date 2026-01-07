import React, { useState } from "react";
import { Menu, X } from "lucide-react";


const Navbar = ({ openLogin, openRegister, openForgot }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Books", link: "#books" },
   
  ];

  return (
    <nav className="w-full fixed top-0 left-0 z-40 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-indigo-700 tracking-wide">
          BookVerse
        </h1>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-8 font-medium text-gray-700">
          {navLinks.map((item, i) => (
            <li key={i}>
              <a href={item.link} className="hover:text-indigo-600 transition">
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={openLogin}
            className="px-4 py-2 text-indigo-700 font-semibold hover:text-indigo-900 transition"
          >
            Login
          </button>
          <button
            onClick={openRegister}
            className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-500 text-white rounded-full font-semibold shadow hover:scale-105 transition"
          >
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <ul className="flex flex-col px-6 py-4 space-y-4 text-gray-700 font-medium">
            {navLinks.map((item, i) => (
              <li key={i}>
                <a
                  href={item.link}
                  className="block hover:text-indigo-600 transition"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}

            <button
              onClick={() => {
                openLogin();
                setMobileOpen(false);
              }}
              className="text-left text-indigo-700 font-semibold"
            >
              Login
            </button>
            <button
              onClick={() => {
                openRegister();
                setMobileOpen(false);
              }}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-500 text-white py-2 rounded-lg font-semibold"
            >
              Sign Up
            </button>
            <button
              onClick={() => {
                openForgot();
                setMobileOpen(false);
              }}
              className="w-full text-left text-sm text-blue-600 underline mt-2"
            >
              Forgot Password?
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
