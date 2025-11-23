import React from 'react';
import SectionHeader from './SectionHeader';
import FeatureCard from './FeatureCard';

const BookSection = () => {
  const bookItems = [
    {
      icon: "fas fa-book",
      title: "Security Fundamentals",
      description: "Essential reading for understanding core cybersecurity concepts and principles.",
      count: "25 Books",
      color: "amber"
    },
    {
      icon: "fas fa-user-secret",
      title: "Ethical Hacking",
      description: "Learn penetration testing and ethical hacking methodologies from experts.",
      count: "18 Guides",
      color: "red"
    },
    {
      icon: "fas fa-network-wired",
      title: "Network Security",
      description: "Comprehensive guides on securing networks and infrastructure.",
      count: "22 Resources",
      color: "blue"
    },
    {
      icon: "fas fa-lock",
      title: "Cryptography",
      description: "Master encryption, cryptography, and secure communication protocols.",
      count: "15 Titles",
      color: "green"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Learning Resources"
          title="Essential Security Books"
          subtitle="Curated collection of must-read cybersecurity books, from beginner guides to advanced technical references."
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bookItems.map((item, index) => (
            <FeatureCard
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
              count={item.count}
              color={item.color}
              link="/books"
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300 border border-gray-200 hover:border-blue-300 shadow-lg hover:shadow-xl flex items-center gap-3 mx-auto">
            <i className="fas fa-book-open"></i>
            Browse Book Library
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BookSection;