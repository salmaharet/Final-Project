import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Cookies from "js-cookie";
import axios from "axios";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc =
  `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

const API = "http://localhost:5000";

const Reader = () => {
  const { bookId } = useParams();
  const [searchParams] = useSearchParams();
  const userId = Cookies.get("userId") || localStorage.getItem("userId") || sessionStorage.getItem("userId");

  const [book, setBook] = useState(null);
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [totalPages, setTotalPages] = useState(1);

  // Load the book info
  useEffect(() => {
    axios.get(`${API}/api/admin/books`)
      .then(res => {
        const found = res.data.find(b => b._id === bookId);
        setBook(found);
      })
      .catch(console.error);
  }, [bookId]);

  // Load saved progress
  useEffect(() => {
    if (!userId) return;

    axios.get(`${API}/api/progress/${userId}`)
      .then(res => {
        const progress = res.data.find(p => String(p.bookId) === String(bookId));
        if (progress?.currentPage) setPage(progress.currentPage);
      })
      .catch(console.error);
  }, [userId, bookId]);

  // Save progress to backend
  const saveProgress = async (newPage) => {
    setPage(newPage);

    if (!userId) return;

    try {
      await axios.post(`${API}/api/progress/update`, {
        userId,
        bookId,
        currentPage: newPage,
        totalPages
      });
    } catch (err) {
      console.error("Error saving progress:", err);
    }
  };

  if (!book) return <p className="text-center mt-20">Loading book...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-4">{book.title}</h2>

      <div className="bg-white shadow rounded p-4 max-w-4xl w-full">
        <Document
          file={`${API}/uploads/${book.pdf}`}
          onLoadSuccess={({ numPages }) => setTotalPages(numPages)}
        >
          <Page pageNumber={page} />
        </Document>
      </div>

      {/* Pagination */}
      <div className="flex gap-4 mt-6">
        <button
          disabled={page <= 1}
          onClick={() => saveProgress(page - 1)}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="font-semibold">
          Page {page} / {totalPages}
        </span>

        <button
          disabled={page >= totalPages}
          onClick={() => saveProgress(page + 1)}
          className="px-4 py-2 bg-purple-600 text-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Reader;
