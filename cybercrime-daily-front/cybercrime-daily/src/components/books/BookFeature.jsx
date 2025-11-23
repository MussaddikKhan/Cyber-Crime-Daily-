import React, { useState } from "react";

export default function BookFeature({ book }) {
  const [imageError, setImageError] = useState(false);

  // Fallback covers
  const fallbackCovers = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
    "https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
  ];

  const getFallbackCover = () => {
    const index = book.title ? book.title.length % fallbackCovers.length : 0;
    return fallbackCovers[index];
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const imageSrc = imageError || !book.image_url ? getFallbackCover() : book.image_url;

  const handleReadBook = () => {
    if (book.url && book.url !== "#") {
      window.open(book.url, '_blank', 'noopener noreferrer');
    }
  };

  return (
    <section className="bg-white py-16 border-b">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Book Cover with Error Handling */}
        <div className="flex justify-center">
          <img
            src={imageSrc}
            alt={book.title}
            className="w-80 h-96 object-cover rounded-xl shadow-xl"
            onError={handleImageError}
            loading="lazy"
          />
        </div>

        {/* Book Details */}
        <div className="space-y-6">
          <div>
            <h2 className="text-4xl font-bold text-gray-900">{book.title}</h2>
            <p className="text-xl text-gray-600 mt-2">by {book.author || "Unknown Author"}</p>
          </div>

          <p className="text-gray-700 text-lg leading-relaxed">
            {book.summary || book.description || "No description available."}
          </p>

          <div className="flex flex-wrap gap-6 text-gray-600 text-sm">
            <span className="flex items-center gap-2">
              <i className="fas fa-book"></i>
              {book.pages || 250} pages
            </span>
            <span className="flex items-center gap-2">
              <i className="fas fa-star text-yellow-500"></i>
              {book.rating || 4.2} rating
            </span>
            <span className="flex items-center gap-2">
              <i className="fas fa-tag"></i>
              {book.category || "Cybersecurity"}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              book.level === "Beginner" 
                ? "bg-green-100 text-green-800"
                : book.level === "Intermediate"
                ? "bg-yellow-100 text-yellow-800"
                : "bg-red-100 text-red-800"
            }`}>
              {book.level || "Intermediate"}
            </span>
          </div>

          <button
            onClick={handleReadBook}
            disabled={!book.url || book.url === "#"}
            className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 ${
              book.url && book.url !== "#"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg transform hover:-translate-y-1"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {book.url && book.url !== "#" ? (
              <>
                <i className="fas fa-external-link-alt mr-2"></i>
                Read This Book
              </>
            ) : (
              "No Download Available"
            )}
          </button>
        </div>
      </div>
    </section>
  );
}