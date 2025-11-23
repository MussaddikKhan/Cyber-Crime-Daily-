import React, { useEffect, useState } from "react";
import { fetchNews } from "../api/api";
import NewsCard from "../components/news/NewsCard";
import Sidebar from "../components/news/Sidebar";
import Pagination from "../components/news/Pagination";
import DatePicker from "../components/DatePicker"; // custom date picker

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [page, setPage] = useState(1);
  const [filterDate, setFilterDate] = useState(null);

  const perPage = 7;

  const placeholderImages = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&w=1000&q=80",
    "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&w=1000&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&w=1000&q=80",
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&w=1000&q=80",
  ];

  const getRandomPlaceholder = () =>
    placeholderImages[Math.floor(Math.random() * placeholderImages.length)];

  /* ----------------------------------------------------
      FIX: Convert "25 Oct 2025" → "2025-10-25" (NO Date())
  ---------------------------------------------------- */
  const convertToISO = (str) => {
    const [day, month, year] = str.split(" ");
    const map = {
      Jan: "01",
      Feb: "02",
      Mar: "03",
      Apr: "04",
      May: "05",
      Jun: "06",
      Jul: "07",
      Aug: "08",
      Sep: "09",
      Oct: "10",
      Nov: "11",
      Dec: "12",
    };
    return `${year}-${map[month]}-${day.padStart(2, "0")}`;
  };

  useEffect(() => {
    const loadNews = async () => {
      const data = await fetchNews();

      const processed = (Array.isArray(data) ? data : [])
        .map((n) => {
          const iso = convertToISO(n.published_at);

          return {
            ...n,
            image_url: n.image_url || getRandomPlaceholder(),
            isoDate: iso, // FIXED
            formattedDate: n.published_at,
          };
        })
        .sort((a, b) => (a.isoDate < b.isoDate ? 1 : -1)); // FIXED sorting

      setNews(processed);
    };

    loadNews();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [filterDate]);

  /* ----------------------------------------------------
      FILTER BY EXACT DATE (String Compare Only)
  ---------------------------------------------------- */
  let filteredNews = news;

  if (filterDate) {
    filteredNews = news.filter((n) => n.isoDate === filterDate);
  }

  /* ----------------------------------------------------
      PAGINATION
  ---------------------------------------------------- */
  const start = (page - 1) * perPage;
  const end = page * perPage;
  const paginatedNews = filteredNews.slice(start, end);

  const featured = paginatedNews[0];
  const cards = paginatedNews.slice(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-gray-100 pt-20 text-gray-900">
      <div className="container mx-auto px-4 lg:px-8 py-8">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-8 gap-6">
          <h2 className="text-3xl font-bold">Latest Cyber News</h2>

          <div className="flex items-center gap-4">
            {/* 🔥 Custom floating DatePicker (same as BlogPage) */}
            <div className="w-64">
              <DatePicker
                value={filterDate}
                onChange={(val) => setFilterDate(val)}
              />
            </div>

            {filterDate && (
              <button
                onClick={() => setFilterDate(null)}
                className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* FEATURED NEWS */}
        {featured && (
          <div className="relative rounded-3xl overflow-hidden mb-16 group cursor-pointer transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10" />

            <img
              src={featured.image_url}
              alt={featured.title}
              className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute bottom-0 left-0 right-0 z-20 p-8 lg:p-12">
              <div className="max-w-4xl">
                <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                  {featured.title}
                </h1>

                <p className="text-gray-300 text-lg mb-6 line-clamp-3 max-w-3xl">
                  {featured.abstract || "Cybersecurity updates..."}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={featured.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 text-black px-8 py-4 rounded-xl font-semibold"
                  >
                    Read Full Story
                  </a>

                  <div className="text-gray-400 text-sm">
                    Published {featured.formattedDate} • {featured.source}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MAIN SECTION */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* LEFT — Cards */}
          <div className="w-full lg:w-2/3">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {cards.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>

            <Pagination
              currentPage={page}
              totalPages={Math.ceil(filteredNews.length / perPage)}
              onPageChange={(p) => setPage(p)}
            />
          </div>

          {/* RIGHT — Sidebar */}
          <Sidebar
            recent={filteredNews.slice(0, 5)}
            top={filteredNews.slice(5, 10)}
          />
        </div>
      </div>
    </div>
  );
}
