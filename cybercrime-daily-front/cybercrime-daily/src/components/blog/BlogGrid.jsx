import React from "react";
import BlogCard from "./BlogCard";



const BlogGrid = ({ blogs }) => {
  console.log("GRID RECEIVED:", blogs);

  if (!Array.isArray(blogs)) {
    return <p>No blogs found</p>;
  }

  const safeBlogs = blogs.filter(b => b && typeof b === "object");

  if (safeBlogs.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No articles found</h3>
        <p className="text-gray-500">Try a different category.</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {safeBlogs.map((blog, index) => (
        <BlogCard key={blog?.id || index} blog={blog} />
      ))}
    </div>
  );
};

export default BlogGrid;
