import React, { useEffect, useState } from "react";
import { fetchBooks } from "../api/api";
import BookCategories from "../components/books/BookCategories";
import BooksGrid from "../components/books/BooksGrid";
import BooksSidebar from "../components/books/BooksSidebar";
import BookFeature from "../components/books/BookFeature";
import Pagination from "../components/news/Pagination";

/* ----------------------------------------------------
   FALLBACK IMAGES - IMPROVED
---------------------------------------------------- */
const fallbackCovers = [
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
  "https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
  "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
  "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
  "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&fit=crop&w=400&h=600&q=80",
];

const getFallback = (title) => {
  return fallbackCovers[title?.length % fallbackCovers.length] || fallbackCovers[0];
};

// Improved image getter with better error handling
const getImage = (book) => {
  // First priority: Direct image URL from API
  if (book.image_url && book.image_url.trim() !== "" && !book.image_url.includes('undefined')) {
    return book.image_url;
  }
  
  // Second priority: Use thumbnail if available
  if (book.thumbnail && book.thumbnail.trim() !== "" && !book.thumbnail.includes('undefined')) {
    return book.thumbnail;
  }
  
  // Third priority: Open Library covers
  if (book.isbn_13) {
    return `https://covers.openlibrary.org/b/isbn/${book.isbn_13}-L.jpg`;
  }
  
  // Final fallback
  return getFallback(book.title);
};

/* ----------------------------------------------------
   IMPROVED CATEGORY DETECTOR
---------------------------------------------------- */
const detectCategory = (book) => {
  const text = `${book.title || ''} ${book.summary || ''} ${book.description || ''}`.toLowerCase();

  // More comprehensive category detection
  const categoryKeywords = {
    "Network Security": ['network', 'tcp', 'ip', 'firewall', 'router', 'switch', 'vpn', 'lan', 'wan'],
    "Ethical Hacking": ['hack', 'pentest', 'penetration', 'exploit', 'vulnerability', 'metasploit', 'kali', 'red team'],
    "Cryptography": ['crypto', 'encrypt', 'decrypt', 'cipher', 'rsa', 'aes', 'ssl', 'tls'],
    "Cloud Security": ['cloud', 'aws', 'azure', 'gcp', 'google cloud', 'serverless'],
    "Incident Response": ['incident', 'forensic', 'response', 'investigation', 'breach', 'malware'],
    "Compliance": ['policy', 'compliance', 'regulation', 'gdpr', 'hipaa', 'iso', 'nist'],
    "Cyber Defense": ['defense', 'soc', 'blue team', 'siem', 'threat hunting', 'endpoint'],
  };

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some(keyword => text.includes(keyword))) {
      return category;
    }
  }

  return "Cybersecurity"; // default fallback
};

/* ----------------------------------------------------
   MAIN COMPONENT
---------------------------------------------------- */
export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const categories = [
    "All",
    "Network Security",
    "Ethical Hacking",
    "Cryptography",
    "Cyber Defense",
    "Incident Response",
    "Cloud Security",
    "Compliance",
    "Cybersecurity",
  ];

  /* ----------------------------------------------------
     FETCH + PROCESS BOOKS - FIXED
  ---------------------------------------------------- */
  useEffect(() => {
    const loadBooks = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchBooks();
        
        // Process books with proper category assignment
        const processed = data.map((book, index) => {
          const finalImageUrl = getImage(book);
          const summary = book.description || book.summary || "No description available";
          const category = detectCategory({ ...book, summary });

          console.log(`Book: ${book.title} -> Category: ${category}`);

          return {
            ...book,
            id: book.id || `book-${index}`,
            image_url: finalImageUrl,
            image: finalImageUrl,
            thumbnail: finalImageUrl, // Use same image for all
            pages: book.pages || 250,
            rating: book.rating || 4.2,
            summary,
            category: category,
            level: book.level || "Intermediate",
            source: book.source || "Open Library",
            url: book.url || book.download_url || "#",
          };
        });

        setBooks(processed);
        
      } catch (error) {
        console.error('Error loading books:', error);
        setError('Failed to load books. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);

  /* ----------------------------------------------------
     RESET PAGE WHEN CATEGORY CHANGES
  ---------------------------------------------------- */
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  /* ----------------------------------------------------
     CATEGORY FILTERING - FIXED
  ---------------------------------------------------- */
  const filteredBooks = activeCategory === "All" 
    ? books 
    : books.filter((book) => book.category === activeCategory);

  console.log(`Active: ${activeCategory}, Filtered: ${filteredBooks.length} books`);

  /* ----------------------------------------------------
     PAGINATION LOGIC
  ---------------------------------------------------- */
  const totalPages = Math.ceil(filteredBooks.length / pageSize);
  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  /* ----------------------------------------------------
     FEATURED BOOK
  ---------------------------------------------------- */
  const featuredBook = paginatedBooks[0] || null;

  /* ----------------------------------------------------
     SIDEBAR BOOKS
  ---------------------------------------------------- */
  const newReleases = paginatedBooks.slice(0, 3);
  const popularBooks = [...paginatedBooks]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 4);

  /* ----------------------------------------------------
     LOADING AND ERROR STATES
  ---------------------------------------------------- */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          Loading books...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        <div className="text-center text-red-600">
          {error}
        </div>
      </div>
    );
  }

  /* ----------------------------------------------------
     PAGE UI
  ---------------------------------------------------- */
  return (
    <div className="min-h-screen bg-gray-50">
      <BookCategories
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {featuredBook && <BookFeature book={featuredBook} />}

      <div className="container mx-auto px-6 py-16 grid lg:grid-cols-4 gap-12">
        {/* LEFT SIDE: GRID + PAGINATION */}
        <div className="lg:col-span-3">
          {filteredBooks.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-600">
                No books found in "{activeCategory}" category
              </h3>
              <p className="text-gray-500 mt-2">
                Try selecting a different category or check back later for new additions.
              </p>
            </div>
          ) : (
            <>
              <BooksGrid books={paginatedBooks} />
              
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </>
          )}
        </div>

        {/* RIGHT SIDE: SIDEBAR */}
        <BooksSidebar 
          popularBooks={popularBooks} 
          newReleases={newReleases} 
        />
      </div>
    </div>
  );
}