import React from 'react';
import HomeSection from './HomeSection';

const HomeNewsSection = ({ news }) => {
  if (!news || news.length === 0) return null;

  return (
    <HomeSection
      title="Latest Security News"
      subtitle="Stay updated with real-time cybersecurity threats, vulnerabilities, and industry developments."
      viewAllLink="/news"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {news.map((item, index) => (
          <div 
            key={item.id || index} 
            className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-200 group cursor-pointer"
            onClick={() => window.open(item.url, '_blank', 'noopener noreferrer')}
          >
            {/* Image */}
            <div className="aspect-video overflow-hidden">
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded">
                  {item.source}
                </span>
                <span className="text-xs text-gray-500">{item.date}</span>
              </div>

              <h3 className="font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                {item.abstract || "Stay informed about the latest cybersecurity developments and threat intelligence."}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-blue-600 text-sm font-semibold hover:text-blue-700 transition-colors duration-200">
                  Read Full Story
                </span>
                <i className="fas fa-arrow-right text-blue-600 text-sm transform group-hover:translate-x-1 transition-transform duration-200"></i>
              </div>
            </div>
          </div>
        ))}
      </div>
    </HomeSection>
  );
};

export default HomeNewsSection;