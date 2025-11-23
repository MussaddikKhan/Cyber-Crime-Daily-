import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import NewsPage from "./pages/NewsPage";
import BlogPage from "./pages/BlogsPage";
import BooksPage from "./pages/BooksPage";
import Chatbot from "./pages/chatbot";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background text-textPrimary font-sans">

        {/* 🔵 Navbar (fixed at top) */}
        <Navbar />

        {/* 🔵 Main Wrapper (pushes down by navbar height) */}
        <main className="flex-grow pt-20 px-4 md:px-8 lg:px-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/chatbot" element={<Chatbot />} />
          </Routes>
        </main>

        {/* 🔵 Footer */}
        <Footer />
      </div>
    </Router>
  );
}
