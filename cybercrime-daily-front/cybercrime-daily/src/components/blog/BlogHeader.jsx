import React from 'react';

const BlogHeader = () => {
  return (
    <header className="border-b border-gray-100">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl lg:text-7xl font-light text-gray-900 mb-6 tracking-tight">
            Cyber Canvas
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Exploring the intersection of cybersecurity, technology, and digital innovation. 
            Thoughtful insights for the modern security professional.
          </p>
        </div>
      </div>
    </header>
  );
};

export default BlogHeader;