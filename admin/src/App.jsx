import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./admin/AdminLayout";
import BookList from "./pages/BookLists";
import AddBook from "./pages/AdminBooks";
import AdminUsers from "./pages/AdminUsers";
import AdminDiscussions from "./pages/AdminDiscussions";
import AdminSettings from "./pages/AdminSettings";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root → admin/booklist */}
        <Route path="/" element={<Navigate to="/admin/booklist" replace />} />

        {/* Admin Layout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="booklist" replace />} />
          <Route path="booklist" element={<BookList />} />
          <Route path="addbook" element={<AddBook />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="discussions" element={<AdminDiscussions />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Optional 404 */}
        <Route path="*" element={<h1>404 — Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
