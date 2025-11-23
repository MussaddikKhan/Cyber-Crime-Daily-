export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const getPages = () => {
    const pages = [];

    if (currentPage > 2) pages.push(1);
    if (currentPage > 3) pages.push("...");

    const start = Math.max(1, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) pages.push("...");
    if (currentPage < totalPages) pages.push(totalPages);

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-4 py-8">

      {/* Previous */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="
          p-3 rounded-xl bg-white border border-gray-300 text-gray-700 
          hover:bg-gray-50 hover:border-black transition-all duration-200 
          disabled:opacity-40 disabled:cursor-not-allowed shadow-sm
        "
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Pages */}
      <div className="flex items-center gap-2">
        {getPages().map((page, i) => (
          <div key={i}>
            {page === "..." ? (
              <span className="px-4 py-2 text-gray-400 select-none">...</span>
            ) : (
              <button
                onClick={() => onPageChange(page)}
                className={`
                  px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                  ${
                    currentPage === page
                      ? "bg-black text-white shadow-md border border-black"
                      : "bg-white border border-gray-300 text-gray-800 hover:bg-gray-50 hover:border-black"
                  }
                `}
              >
                {page}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="
          p-3 rounded-xl bg-white border border-gray-300 text-gray-700
          hover:bg-gray-50 hover:border-black transition-all duration-200 
          disabled:opacity-40 disabled:cursor-not-allowed shadow-sm
        "
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

    </div>
  );
}
