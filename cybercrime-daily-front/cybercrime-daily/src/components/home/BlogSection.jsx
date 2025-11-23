import React from 'react';
import SectionHeader from './SectionHeader';
import FeatureCard from './FeatureCard';

const BlogSection = () => {
  const blogItems = [
    {
      icon: "fas fa-graduation-cap",
      title: "Security Tutorials",
      description: "Step-by-step guides for implementing security measures and best practices.",
      count: "45 Guides",
      color: "purple"
    },
    {
      icon: "fas fa-chart-line",
      title: "Threat Analysis",
      description: "In-depth analysis of emerging threats and attack methodologies.",
      count: "28 Reports",
      color: "indigo"
    },
    {
      icon: "fas fa-tools",
      title: "Tool Reviews",
      description: "Expert reviews of security tools, software, and penetration testing frameworks.",
      count: "15 Tools",
      color: "cyan"
    },
    {
      icon: "fas fa-comments",
      title: "Expert Opinions",
      description: "Insights and opinions from leading cybersecurity professionals and researchers.",
      count: "32 Experts",
      color: "teal"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Expert Insights"
          title="Security Articles & Guides"
          subtitle="Learn from cybersecurity experts with detailed tutorials, analysis, and thought leadership in digital protection."
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogItems.map((item, index) => (
            <FeatureCard
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
              count={item.count}
              color={item.color}
              link="/blogs"
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-3 mx-auto">
            <i className="fas fa-file-alt"></i>
            Explore All Articles
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;