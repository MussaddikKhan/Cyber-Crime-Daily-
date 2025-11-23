import React from 'react';

const SectionHeader = ({ title, subtitle, badge }) => {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16">
      {badge && (
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
          <span>{badge}</span>
        </div>
      )}
      <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
        {title}
      </h2>
      <p className="text-xl text-gray-600 leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
};

export default SectionHeader;