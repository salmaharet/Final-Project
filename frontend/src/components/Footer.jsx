import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        
        {/* Brand Info */}
        <div>
          <h3 className="font-bold text-2xl text-white  mb-3 hover:text-rose-400 transition-all">
            BookVerse
          </h3>
          <p className="text-gray-300">
            Your digital community for reading, growth, and connection.
          </p>
        </div>

        {/* About Section */}
        {/* About Section */}
<div>
  <h4 className="font-semibold mb-4 text-gray-100">Quick Links</h4>
  <ul className="space-y-2 text-gray-400">
    <li>
      <a href="#home" className="hover:text-rose-600 transition">
        Home
      </a>
    </li>
    <li>
      <a href="#about" className="hover:text-rose-600 transition">
        About
      </a>
    </li>
    <li>
      <a href="#books" className="hover:text-rose-600 transition">
        Books
      </a>
    </li>
  </ul>
</div>


        {/* Support Section */}
        <div>
          <h4 className="font-semibold mb-4 text-gray-100">Support</h4>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/faq" className="hover:text-rose-600 transition">FAQ</Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-rose-600 transition">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms-of-service" className="hover:text-rose-600 transition">Terms of Service</Link>
            </li>
            
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="font-semibold mb-4 text-gray-100">Follow Us</h4>
          <div className="flex gap-4">
            <Link
              to="#"
              className="text-gray-400 hover:text-rose-600 hover:scale-110 transition-transform"
            >
              <Instagram size={24} />
            </Link>
            <Link
              to="#"
              className="text-gray-400 hover:text-rose-600 hover:scale-110 transition-transform"
            >
              <Twitter size={24} />
            </Link>
            <Link
              to="#"
              className="text-gray-400 hover:text-rose-600 hover:scale-110 transition-transform"
            >
              <Facebook size={24} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} BookVerse. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
