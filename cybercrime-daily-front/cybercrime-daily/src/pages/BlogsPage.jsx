import React, { useEffect, useState } from "react";
import { fetchBlogs } from "../api/api";
import BlogCategories from "../components/blog/BlogCategories";
import BlogFeatured from "../components/blog/BlogFeatured";
import BlogGrid from "../components/blog/BlogGrid";
import BlogSidebar from "../components/blog/BlogSidebar";
import Pagination from "../components/news/Pagination";
import DatePicker from "../components/DatePicker";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [filterDate, setFilterDate] = useState(null);

  const perPage = 5;

  const categories = [
    "All",
    "Security",
    "Technology",
    "Privacy",
    "Hacking",
    "IoT",
    "Cloud",
  ];

  const placeholders = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&w=1200&q=80",
    "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&w=1200&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&w=1200&q=80",
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&w=1200&q=80",
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&w=1200&q=80",
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&w=1200&q=80",
  ];

  const getRandomPlaceholder = () =>
    placeholders[Math.floor(Math.random() * placeholders.length)];

  useEffect(() => {
    const loadBlogs = async () => {
      const data = await fetchBlogs();
      const raw = data?.blogs || data || [];

      const blogData = raw
        .filter(Boolean)
        .map((item) => {
          const iso = new Date(item.published_at).toISOString().split("T")[0];

          return {
            ...item,
            image_url: item.image_url || getRandomPlaceholder(),
            category:
              categories[Math.floor(Math.random() * (categories.length - 1)) + 1],
            isoDate: iso,
            date: new Date(iso).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            }),
            readTime: `${Math.floor(Math.random() * 8) + 3} min read`,
            author: `Security Expert ${Math.floor(Math.random() * 10) + 1}`,
          };
        })
        .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));

      setBlogs(blogData);
    };

    loadBlogs();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [activeCategory, filterDate]);

  /* CATEGORY FILTER */
  let filteredBlogs =
    activeCategory === "All"
      ? blogs
      : blogs.filter((blog) => blog.category === activeCategory);

  /* DATE FILTER */
  if (filterDate) {
    filteredBlogs = filteredBlogs.filter((blog) => blog.isoDate === filterDate);
  }

  /* PAGINATION */
  const start = (page - 1) * perPage;
  const end = page * perPage;
  const paginated = filteredBlogs.slice(start, end);

  const featuredBlog = paginated[0] || null;
  const gridBlogs = featuredBlog ? paginated.slice(1) : [];

  let sidebarBlogs = paginated.filter(
    (b) => featuredBlog && b.id !== featuredBlog?.id
  );

  if (sidebarBlogs.length < 4) {
    const needed = 4 - sidebarBlogs.length;
    const fallback = filteredBlogs
      .filter((b) => !sidebarBlogs.includes(b) && b.id !== featuredBlog?.id)
      .slice(0, needed);
    sidebarBlogs = [...sidebarBlogs, ...fallback];
  }

  sidebarBlogs = sidebarBlogs.slice(0, 4);

  const clearAllFilters = () => {
    setActiveCategory("All");
    setFilterDate(null);
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-200">
        <div className="container mx-auto px-6 py-8">

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Cybersecurity Blog
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest security trends, threats, and technologies
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">

            <BlogCategories
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            {/* Date Picker */}
            <div className="flex items-center gap-4">
              <div className="w-64">
                <DatePicker
                  value={filterDate}
                  onChange={(dateStr) => setFilterDate(dateStr)}
                />
              </div>

              {(filterDate || activeCategory !== "All") && (
                <button
                  onClick={clearAllFilters}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium rounded-xl hover:bg-gray-100 transition-all duration-200"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          {(filterDate || activeCategory !== "All") && (
            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm text-gray-500 font-medium">
                Active filters:
              </span>

              <div className="flex flex-wrap gap-2">
                {filterDate && (
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100 text-purple-700 text-sm font-medium">
                    {new Date(filterDate).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                    <button
                      onClick={() => setFilterDate(null)}
                      className="hover:text-purple-900 transition-colors"
                    >
                      ✕
                    </button>
                  </span>
                )}

                {activeCategory !== "All" && (
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                    {activeCategory}
                    <button
                      onClick={() => setActiveCategory("All")}
                      className="hover:text-blue-900 transition-colors"
                    >
                      ✕
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Featured */}
      {featuredBlog && <BlogFeatured blog={featuredBlog} />}

      <div className="container mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-3 gap-12">

          {/* MAIN GRID */}
          <div className="lg:col-span-2">
            {filteredBlogs.length === 0 ? (
              <div className="text-center py-16">
                <h3 className="text-xl font-semibold text-gray-600 mb-3">
                  No blogs found
                </h3>
                <button
                  onClick={clearAllFilters}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
                >
                  Show All Blogs
                </button>
              </div>
            ) : (
              <>
                <BlogGrid blogs={gridBlogs} />

                <Pagination
                  currentPage={page}
                  totalPages={Math.ceil(filteredBlogs.length / perPage)}
                  onPageChange={setPage}
                />
              </>
            )}
          </div>

          <BlogSidebar popularBlogs={sidebarBlogs} />
        </div>
      </div>
    </div>
  );
}
