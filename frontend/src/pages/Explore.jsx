import { useState } from "react";
import { Search, Filter, Star, ChevronDown, Grid, List, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const Explore = () => {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedAuthors, setSelectedAuthors] = useState([]);

  const genres = ["Fiction", "Romance", "Science Fiction", "Mystery", "Self-Help", "Biography", "History", "Fantasy"];
  const authors = ["J.K. Rowling", "George Orwell", "Chimamanda Adichie", "Stephen King", "Margaret Atwood", "Haruki Murakami"];

  const books = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    title: `The Great Adventure ${i + 1}`,
    author: authors[i % authors.length],
    rating: (4 + Math.random() * 1).toFixed(1),
    reviews: Math.floor(Math.random() * 1000) + 100,
    genre: genres[i % genres.length],
    description: "A captivating story that will take you on an unforgettable journey through imagination and wonder.",
    isFeatured: i % 4 === 0
  }));

  const toggleGenre = (genre) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const toggleAuthor = (author) => {
    setSelectedAuthors(prev =>
      prev.includes(author)
        ? prev.filter(a => a !== author)
        : [...prev, author]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Explore Our <span className="text-rose-600">Library</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover thousands of books across all genres. Find your next favorite read with our curated collection.
          </p>
        </div>

        {/* SEARCH AND CONTROLS BAR */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            
            {/* SEARCH BAR */}
            <div className="relative flex-1 w-full max-w-2xl">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search books, authors, genres..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all bg-gray-50 hover:bg-white"
              />
            </div>

            {/* VIEW CONTROLS */}
            <div className="flex items-center gap-4 w-full lg:w-auto">
              {/* FILTER TOGGLE */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-3 bg-rose-600 text-white rounded-xl hover:bg-rose-700 transition-colors"
              >
                <Filter size={18} />
                Filters
                <ChevronDown 
                  size={16} 
                  className={`transition-transform ${showFilters ? 'rotate-180' : ''}`}
                />
              </button>

              {/* VIEW MODE TOGGLE */}
              <div className="flex bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "grid" 
                      ? "bg-white text-rose-600 shadow-sm" 
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "list" 
                      ? "bg-white text-rose-600 shadow-sm" 
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* EXPANDABLE FILTERS */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* GENRE FILTER */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {genres.map((genre, i) => (
                      <button
                        key={i}
                        onClick={() => toggleGenre(genre)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedGenres.includes(genre)
                            ? "bg-rose-600 text-white shadow-sm"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                </div>

                {/* RATING FILTER */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Minimum Rating</h3>
                  <div className="flex flex-wrap gap-2">
                    {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setSelectedRating(rating === selectedRating ? null : rating)}
                        className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedRating === rating
                            ? "bg-amber-500 text-white shadow-sm"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        <Star size={14} className={selectedRating === rating ? "fill-white" : "fill-amber-400"} />
                        {rating}+
                      </button>
                    ))}
                  </div>
                </div>

                {/* AUTHOR FILTER */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Popular Authors</h3>
                  <div className="flex flex-wrap gap-2">
                    {authors.map((author, i) => (
                      <button
                        key={i}
                        onClick={() => toggleAuthor(author)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedAuthors.includes(author)
                            ? "bg-blue-600 text-white shadow-sm"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {author}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* FILTER ACTIONS */}
              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    setSelectedGenres([]);
                    setSelectedRating(null);
                    setSelectedAuthors([]);
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="px-6 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors font-medium"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RESULTS SUMMARY */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{books.length}</span> books
            {selectedGenres.length > 0 && ` in ${selectedGenres.join(", ")}`}
          </div>
          
          {/* SORT OPTIONS */}
          <select className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none">
            <option>Sort by: Popularity</option>
            <option>Sort by: Highest Rated</option>
            <option>Sort by: Newest</option>
            <option>Sort by: Title A-Z</option>
          </select>
        </div>

        {/* BOOKS GRID/LIST VIEW */}
        <div className={
          viewMode === "grid" 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "space-y-4"
        }>
          {books.map((book) => (
            <Link
              to={`/books/${book.id}`}
              key={book.id}
              className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-rose-200 ${
                viewMode === "list" ? "flex" : ""
              } ${book.isFeatured ? 'ring-2 ring-amber-400' : ''}`}
            >
              {/* BOOK COVER */}
              <div className={`relative ${viewMode === "list" ? "w-32 flex-shrink-0" : "w-full"}`}>
                <div className={`bg-gradient-to-br from-rose-100 to-blue-100 ${viewMode === "list" ? "h-32" : "h-60"}`}></div>
                {book.isFeatured && (
                  <div className="absolute top-3 left-3 bg-amber-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                    Featured
                  </div>
                )}
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-amber-400 fill-current" />
                    <span className="text-sm font-semibold text-gray-900">{book.rating}</span>
                  </div>
                </div>
              </div>

              {/* BOOK INFO */}
              <div className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 group-hover:text-rose-600 transition-colors line-clamp-2">
                    {book.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 text-sm mb-3">{book.author}</p>
                
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <span className="bg-gray-100 px-2 py-1 rounded-md">{book.genre}</span>
                  <span>{book.reviews} reviews</span>
                </div>

                {viewMode === "list" && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {book.description}
                  </p>
                )}

                <div className="flex gap-2">
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className="flex-1 bg-rose-600 text-white py-2 rounded-lg hover:bg-rose-700 transition-colors font-medium text-sm text-center"
                  >
                    Add to List
                  </button>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className="p-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <BookOpen size={16} />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center items-center gap-2 mt-16">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-600">
            Previous
          </button>
          
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              className={`w-10 h-10 rounded-lg font-medium transition-all ${
                page === 1
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              {page}
            </button>
          ))}
          
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-600">
            Next
          </button>
        </div>

        {/* EMPTY STATE (for demonstration) */}
        {books.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No books found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedGenres([]);
                setSelectedRating(null);
                setSelectedAuthors([]);
              }}
              className="px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors font-medium"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;