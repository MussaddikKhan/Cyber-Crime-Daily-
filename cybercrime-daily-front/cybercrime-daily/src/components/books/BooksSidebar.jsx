import React, { useState } from "react";

export default function BooksSidebar({ popularBooks, newReleases }) {
  const [imageErrors, setImageErrors] = useState({});

  // Fallback covers
  const fallbackCovers = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
    "https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
  ];

  const getFallbackCover = (title) => {
    const index = title ? title.length % fallbackCovers.length : 0;
    return fallbackCovers[index];
  };

  const handleImageError = (bookId) => {
    setImageErrors(prev => ({ ...prev, [bookId]: true }));
  };

  const getImageSrc = (book) => {
    return imageErrors[book.id] || !book.image_url 
      ? getFallbackCover(book.title)
      : book.image_url;
  };

  return (
    <div className="space-y-10 sticky top-32">
      {/* New Releases */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h3 className="font-bold text-lg text-gray-900 mb-2">New Releases</h3>
        <p className="text-sm text-gray-500 mb-4">Latest cybersecurity books</p>
        <div className="space-y-4">
          {newReleases.map((book, index) => (
            <div key={book.id || index} className="flex gap-3 group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <img 
                src={getImageSrc(book)} 
                alt={book.title}
                className="w-12 h-16 rounded object-cover flex-shrink-0"
                onError={() => handleImageError(book.id)}
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {book.title}
                </p>
                <p className="text-xs text-gray-500 mt-1">{book.author}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-yellow-500">
                    <i className="fas fa-star"></i> {book.rating}
                  </span>
                  <span className="text-xs text-gray-400">{book.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Most Popular */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h3 className="font-bold text-lg text-gray-900 mb-2">Most Popular</h3>
        <p className="text-sm text-gray-500 mb-4">Top rated books</p>
        <div className="space-y-4">
          {popularBooks.map((book, index) => (
            <div key={book.id || index} className="flex justify-between items-center group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                  {book.title}
                </p>
                <p className="text-xs text-gray-500 mt-1">{book.author}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-yellow-500 text-sm">
                  <i className="fas fa-star"></i>
                </span>
                <span className="text-sm font-semibold text-gray-700">{book.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}