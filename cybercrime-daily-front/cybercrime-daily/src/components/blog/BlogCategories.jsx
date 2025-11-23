import React from 'react';

const BlogCategories = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="border-b border-gray-100 sticky top-20 bg-white z-40">
      <div className="container mx-auto px-6">
        <div className="flex overflow-x-auto space-x-8 py-6 scrollbar-hide">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
               className={`whitespace-nowrap px-1 py-2 text-lg font-light transition-colors duration-300 ${
                  activeCategory === category
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-500 hover:text-gray-700"
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogCategories;