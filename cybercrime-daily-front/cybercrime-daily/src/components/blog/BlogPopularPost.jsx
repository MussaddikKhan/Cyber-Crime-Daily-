import React from 'react';

const BlogPopularPost = ({ blog, index }) => {
  const handleClick = () => {
    if (blog.url) {
      window.open(blog.url, '_blank', 'noopener noreferrer');
    }
  };

  return (
    <article 
      className="group cursor-pointer p-4 rounded-xl hover:bg-gray-50 transition-colors duration-300"
      onClick={handleClick}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden">
          <img
            src={blog.image_url}
            alt={blog.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-lg font-light text-gray-900 leading-tight group-hover:text-gray-700 transition-colors line-clamp-2 mb-2">
            {blog.title}
          </h4>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>{blog.category}</span>
            <span>•</span>
            <span>{blog.readTime}</span>
          </div>
          <button className="mt-2 text-gray-900 font-medium hover:text-gray-700 transition-colors text-sm flex items-center gap-1">
            Read Article
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default BlogPopularPost;