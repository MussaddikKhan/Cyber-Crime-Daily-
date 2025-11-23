import React from 'react';

const FeatureCard = ({ icon, title, description, count, color, link }) => {
  const colorClasses = {
    red: 'bg-red-500',
    orange: 'bg-orange-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    indigo: 'bg-indigo-500',
    cyan: 'bg-cyan-500',
    teal: 'bg-teal-500',
    amber: 'bg-amber-500'
  };

  const colorClass = colorClasses[color] || 'bg-blue-500';

  return (
    <div className="group cursor-pointer">
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 h-full border border-gray-100">
        {/* Icon */}
        <div className={`inline-flex items-center justify-center w-16 h-16 ${colorClass} text-white rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <i className={`${icon} text-2xl`}></i>
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
          {title}
        </h3>
        
        <p className="text-gray-600 leading-relaxed mb-4">
          {description}
        </p>

        {/* Count */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
          <span className="text-sm font-semibold text-gray-500">
            {count}
          </span>
          <div className="text-blue-600 group-hover:translate-x-1 transition-transform duration-200">
            <i className="fas fa-arrow-right"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard; 