import React from "react";

const BlogCard = ({ blog }) => {
  console.log("BLOGCARD RECEIVED", blog);
  // 💥 HARD STOP: if blog is undefined, do not render this card
  if (!blog) return null;

  const handleReadMore = () => {
    if (blog.url) {
      window.open(blog.url, "_blank", "noopener noreferrer");
    }
  };

  const handleCardClick = (e) => {
    if (!e.target.closest(".read-more-btn")) {
      handleReadMore();
    }
  };

  return (
    <article
      className="group cursor-pointer bg-white rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-300 hover:shadow-lg"
      onClick={handleCardClick}
    >
      <div className="aspect-[4/3] overflow-hidden rounded-t-2xl">
        <img
          src={blog.image_url}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-900 bg-gray-100 px-3 py-1 rounded-full">
            {blog.category}
          </span>
          <span className="text-sm text-gray-500">{blog.readTime}</span>
        </div>

        <h3 className="text-2xl font-light text-gray-900 leading-tight group-hover:text-gray-700 transition-colors">
          {blog.title}
        </h3>

        <p className="text-gray-600 leading-relaxed line-clamp-3">
          {blog.abstract?.slice(0, 120) ||
            "Exploring the latest developments in cybersecurity."}
        </p>

        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-700 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">SE</span>
            </div>
            <div>
              <p className="text-gray-900 font-medium text-sm">{blog.author}</p>
              <p className="text-gray-500 text-xs">{blog.date}</p>
            </div>
          </div>

          <button
            onClick={handleReadMore}
            className="read-more-btn text-gray-900 font-medium hover:text-gray-700 transition-colors duration-300 flex items-center gap-1 text-sm"
          >
            Read More
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
