import React from 'react';

const BlogFeatured = ({ blog }) => {
  if (!blog) return null;   // 💥 FIX

  const handleReadMore = () => {
    if (blog.url) {
      window.open(blog.url, '_blank', 'noopener noreferrer');
    }
  };

  return (
    <section className="border-b border-gray-100">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-gray-900 bg-gray-100 px-3 py-1 rounded-full">
                {blog.category}
              </span>
              <span className="text-sm text-gray-500">{blog.readTime}</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6 leading-tight">
              {blog.title}
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {blog.abstract ||
                "An in-depth exploration of cybersecurity trends."}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-700 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">SE</span>
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">{blog.author}</p>
                    <p className="text-gray-500 text-sm">{blog.date}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleReadMore}
                className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-300 font-medium flex items-center gap-2"
              >
                Read Full Article
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer" onClick={handleReadMore}>
              <img
                src={blog.image_url}
                alt={blog.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogFeatured;
