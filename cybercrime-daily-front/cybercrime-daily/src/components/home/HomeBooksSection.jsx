import React from 'react';
import HomeSection from './HomeSection';

const HomeBooksSection = ({ books }) => {
  if (!books || books.length === 0) return null;

  return (
    <HomeSection
      title="Essential Security Reading"
      subtitle="Curated collection of must-read cybersecurity books for professionals and enthusiasts."
      viewAllLink="/books"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {books.map((book, index) => (
          <div 
            key={book.id || index} 
            className="bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-200 group cursor-pointer"
            onClick={() => window.open(book.url, '_blank', 'noopener noreferrer')}
          >
            {/* Book Cover */}
            <div className="aspect-[3/4] overflow-hidden bg-gray-100">
              <img
                src={book.image_url}
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">
                  {book.category}
                </span>
                <div className="flex items-center gap-1 text-yellow-500">
                  <i className="fas fa-star text-xs"></i>
                  <span className="text-gray-600 text-xs font-semibold">{book.rating}</span>
                </div>
              </div>

              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                {book.title}
              </h3>

              <p className="text-gray-600 text-sm mb-3">
                by {book.author}
              </p>

              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4">
                {book.summary || "Essential cybersecurity reading covering fundamental concepts and advanced techniques."}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{book.pages} pages</span>
                <span className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200">
                  Read Book
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </HomeSection>
  );
};

export default HomeBooksSection;