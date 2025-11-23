import React from 'react';
import BlogPopularPost from './BlogPopularPost';

const BlogSidebar = ({ popularBlogs }) => {
  if (!popularBlogs) return null;  // FIX

  return (
    <div className="sticky top-32 space-y-12">
      <div className="space-y-6">
        <h3 className="text-2xl font-light text-gray-900">About Canvas</h3>
        <p className="text-gray-600 leading-relaxed">
          A curated space for cybersecurity professionals and enthusiasts.
        </p>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-light text-gray-900">Popular</h3>
        <div className="space-y-8">
          {(popularBlogs || []).map((blog, index) =>
            blog ? <BlogPopularPost key={blog.id || index} blog={blog} index={index} /> : null
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogSidebar;
