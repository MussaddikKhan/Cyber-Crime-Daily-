import React from 'react';
import HomeSection from './HomeSection';

const HomeBlogSection = ({ blogs }) => {
  if (!blogs || blogs.length === 0) return null;

  return (
    <HomeSection
      title="Expert Security Insights"
      subtitle="Learn from cybersecurity professionals with in-depth analysis, tutorials, and thought leadership."
      viewAllLink="/blogs"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {blogs.map((blog, index) => (
          <div 
            key={blog.id || index} 
            className="bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-200 group cursor-pointer"
            onClick={() => window.open(blog.url, '_blank', 'noopener noreferrer')}
          >
            {/* Image */}
            <div className="aspect-video overflow-hidden">
              <img
                src={blog.image_url}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                  {blog.category}
                </span>
                <span className="text-xs text-gray-500">{blog.readTime}</span>
              </div>

              <h3 className="font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                {blog.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                {blog.abstract || "Expert insights and analysis on cybersecurity trends and best practices."}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-medium">SE</span>
                  </div>
                  <span className="text-gray-700 text-sm font-medium">{blog.author}</span>
                </div>
                <span className="text-gray-500 text-xs">{blog.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </HomeSection>
  );
};

export default HomeBlogSection;