import React from 'react';
import BookCard from './BookCard';

const BooksGrid = ({ books }) => {
  
  if (!books || books.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-gray-400 text-6xl mb-4">📚</div>
        <h3 className="text-2xl font-semibold text-gray-600 mb-4">No books found</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          We couldn't find any books matching your criteria. Try selecting a different category or check back later for new additions.
        </p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {books.map((book, index) => (
        <BookCard key={book.id || index} book={book} />
      ))}
    </div>
  );
};

export default BooksGrid;