import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Core Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import BookDetails from "./pages/BookDetails";

// Dashboard
import DashboardLayout from "./components/dashboard/DashboardLayout";
import MyBooks from "./components/dashboard/dashpages/MyBooks";
import Discussions from "./components/dashboard/dashpages/Discussions";
import Profile from "./components/dashboard/dashpages/Profile";
import Reader from "./components/dashboard/dashpages/Reader";

// Popups + Auth
import LoginPopup from "./pages/LoginModal";
import RegisterPopup from "./pages/SignupModal";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// Support Pages
import FAQ from "./pages/support/FAQ";
import PrivacyPolicy from "./pages/support/PrivacyPolicy";
import TermsOfService from "./pages/support/TermsAndConditions";

function AppContent() {
  const location = useLocation();

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col text-gray-900">
      
      {/* Navbar */}
      {!isDashboard && (
        <Navbar
          openLogin={() => setShowLogin(true)}
          openRegister={() => setShowSignup(true)}
          openForgot={() => setShowForgot(true)}
        />
      )}

      {/* LOGIN */}
      {showLogin && (
        <LoginPopup
          onClose={() => setShowLogin(false)}
          openSignup={() => {
            setShowLogin(false);
            setShowSignup(true);
          }}
          openForgot={() => {
            setShowLogin(false);
            setShowForgot(true);
          }}
        />
      )}

      {/* SIGNUP */}
      {showSignup && (
        <RegisterPopup
          onClose={() => setShowSignup(false)}
          openLogin={() => {
            setShowSignup(false);
            setShowLogin(true);
          }}
        />
      )}

      {/* FORGOT */}
      {showForgot && (
        <ForgotPassword
          onClose={() => setShowForgot(false)}
          openLogin={() => {
            setShowForgot(false);
            setShowLogin(true);
          }}
        />
      )}

      {/* ROUTES */}
      <main className="flex-grow">
        <Routes>

          {/* Home */}
          <Route
            path="/"
            element={
              <Home
                openLogin={() => setShowLogin(true)}
                openSignup={() => setShowSignup(true)}
              />
            }
          />

          {/* Public */}
          <Route path="/explore" element={<Explore />} />
          <Route path="/books/:id" element={<BookDetails />} />

          {/* Auth Pages */}
          <Route
            path="/forgot-password"
            element={
              <ForgotPassword
                openLogin={() => setShowLogin(true)}
                onClose={() => setShowForgot(false)}
              />
            }
          />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="my-books" element={<MyBooks />} />
            <Route path="discussions" element={<Discussions />} />
            <Route path="profile" element={<Profile />} />

            {/* ✅ IMPORTANT FIX (already correct but confirmed) */}
            <Route path="reader/:bookId" element={<Reader />} />
          </Route>

          {/* Support */}
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />

        </Routes>
      </main>

      {/* Footer */}
      {!isDashboard && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}