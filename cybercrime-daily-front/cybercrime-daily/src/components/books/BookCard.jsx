import React, { useState } from 'react';

const BookCard = ({ book }) => {
  const [imageError, setImageError] = useState(false);
  
  // Fallback book covers (cybersecurity themed)
  const fallbackCovers = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
    "https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
  ];

  // Get consistent fallback based on book title
  const getFallbackCover = () => {
    const index = book.title ? book.title.length % fallbackCovers.length : 0;
    return fallbackCovers[index];
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const handleReadBook = () => {
    if (book.url) {
      window.open(book.url, '_blank', 'noopener noreferrer');
    }
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    console.log("Quick view:", book.title);
  };

  const imageSrc = imageError || !book.image_url ? getFallbackCover() : book.image_url;

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group border border-gray-100 overflow-hidden">
      {/* Book Cover */}
      <div className="relative overflow-hidden bg-gray-100">
        <img
          src={imageSrc}
          alt={book.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={handleImageError}
          loading="lazy"
        />
        <div className="absolute top-4 left-4">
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
          onClick={handleQuickView}
          className="absolute top-4 right-4 bg-white/90 text-gray-700 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:text-blue-600"
        >
          <i className="fas fa-eye"></i>
        </button>
        
        {/* Source Badge */}
        <div className="absolute bottom-4 left-4">
          <span className="bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
            {book.source}
          </span>
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Book Info */}
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
            {book.category || "Cybersecurity"}
          </span>
          <div className="flex items-center gap-1 text-sm text-yellow-500">
            <i className="fas fa-star"></i>
            <span className="text-gray-600 font-semibold">{book.rating || "4.5"}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200 min-h-[3rem]">
          {book.title}
        </h3>

        <p className="text-gray-600 font-medium text-sm">
          by {book.author || "Unknown Author"}
        </p>

        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 min-h-[4rem]">
          {book.description || book.summary || "Essential cybersecurity reading covering fundamental concepts and advanced techniques for modern security challenges."}
        </p>

        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <i className="fas fa-book"></i>
              <span>{book.pages || "300"}p</span>
            </div>
            <div className="flex items-center gap-1">
              <i className="fas fa-clock"></i>
              <span>{Math.ceil((book.pages || 300) / 2)}h read</span>
            </div>
          </div>

          <button
            onClick={handleReadBook}
            disabled={!book.url}
            className={`px-6 py-2 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2 text-sm ${
              book.url 
                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            <i className="fas fa-external-link-alt"></i>
            {book.url ? "Read" : "No Link"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;