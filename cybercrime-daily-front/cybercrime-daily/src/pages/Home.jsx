import React, { useEffect, useState } from "react";
import { fetchHomeData, fetchNews, fetchBlogs, fetchBooks } from "../api/api";
import HomeHero from "../components/home/HomeHero";
import HomeNewsSection from "../components/home/HomeNewsSection";
import HomeBlogSection from "../components/home/HomeBlogSection";
import HomeBooksSection from "../components/home/HomeBooksSection";
import HomeCta from "../components/home/HomeCta";

export default function Home() {
  const [homeData, setHomeData] = useState(null);
  const [news, setNews] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        // Fetch all data in parallel
        const [homeData, newsData, blogsData, booksData] = await Promise.all([
          fetchHomeData().catch(() => ({})), // Fallback if endpoint doesn't exist
          fetchNews(),
          fetchBlogs(),
          fetchBooks()
        ]);

        setHomeData(homeData);

        // Process news data (limit to 4 items)
        const processedNews = (Array.isArray(newsData) ? newsData : [])
          .sort((a, b) => new Date(b.published_at) - new Date(a.published_at)) // ⬅ NEW SORT
          .slice(0, 4)
          .map(item => ({
            ...item,
            image_url: item.image_url || getNewsPlaceholder(),
            date: new Date(item.published_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })
          }));

        setNews(processedNews);

        // Process blogs data (limit to 4 items)
        // Convert "25 Oct 2025" → Date object
        const parseDMY = (str) => {
          if (!str) return new Date(0);
          const [day, month, year] = str.split(" ");
          const months = {
            Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
            Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11
          };
          return new Date(year, months[month], parseInt(day));
        };

        const processedBlogs = (Array.isArray(blogsData) ? blogsData : [])
          .sort((a, b) => parseDMY(b.published_at) - parseDMY(a.published_at))   // 🔥 correct sorting
          .slice(0, 4)
          .map(item => ({
            ...item,
            image_url: item.image_url || getBlogPlaceholder(),
            category: item.category || ["Security", "Technology", "Privacy"][Math.floor(Math.random() * 3)],

            // Display formatted date (NOT sorted date)
            date: parseDMY(item.published_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric"
            }),

            readTime: `${Math.floor(Math.random() * 8) + 3} min read`
          }));

        setBlogs(processedBlogs);

        // Process books data (limit to 4 items)
        const processedBooks = (Array.isArray(booksData) ? booksData : [])
          .slice(0, 4)
          .map(item => ({
            ...item,
            image_url: item.image_url || getBookPlaceholder(item.title),
            pages: item.pages || 250,
            rating: item.rating || 4.2,
            category: item.category || "Cybersecurity"
          }));
        setBooks(processedBooks);

      } catch (error) {
        console.error("Error loading home data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Placeholder functions matching your existing code
  const newsPlaceholders = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&w=1000&q=80",
    "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&w=1000&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&w=1000&q=80"
  ];

  const blogPlaceholders = [
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&w=1000&q=80",
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&w=1000&q=80",
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&w=1000&q=80"
  ];

  const bookPlaceholders = [
    "/books/fallback1.jpg",
    "/books/fallback2.jpg",
    "/books/fallback3.jpg"
  ];

  const getNewsPlaceholder = () => newsPlaceholders[Math.floor(Math.random() * newsPlaceholders.length)];
  const getBlogPlaceholder = () => blogPlaceholders[Math.floor(Math.random() * blogPlaceholders.length)];
  const getBookPlaceholder = (title) => bookPlaceholders[(title?.length || 0) % bookPlaceholders.length];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-gray-100 pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-gray-100">
      {/* Hero Section */}
      <HomeHero />

      {/* News Section */}
      <HomeNewsSection news={news} />

      {/* Blog Section */}
      <HomeBlogSection blogs={blogs} />

      {/* Books Section */}
      <HomeBooksSection books={books} />

      {/* CTA Section */}
      <HomeCta />
    </div>
  );
}