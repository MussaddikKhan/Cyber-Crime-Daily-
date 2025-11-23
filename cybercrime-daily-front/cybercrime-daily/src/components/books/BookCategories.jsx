import React from 'react';

const BookCategories = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <section className="bg-white border-b border-gray-200 sticky top-20 z-30 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex overflow-x-auto py-6 gap-4 scrollbar-hide">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`flex-shrink-0 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookCategories;