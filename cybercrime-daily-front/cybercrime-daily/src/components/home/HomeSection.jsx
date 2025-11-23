import React from 'react';

const HomeSection = ({ title, subtitle, children, viewAllLink }) => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {title}
            </h2>
            {subtitle && (
              <p className="text-lg text-gray-600 max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>
          
          {viewAllLink && (
            <a 
              href={viewAllLink}
              className="hidden lg:flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-200"
            >
              View All
              <i className="fas fa-arrow-right text-sm"></i>
            </a>
          )}
        </div>

        {children}

        {viewAllLink && (
          <div className="flex justify-center mt-12 lg:hidden">
            <a 
              href={viewAllLink}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-black px-8 py-3 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 flex items-center gap-2"
            >
              View All
              <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeSection;