import React from "react";

const HomeCta = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">

          {/* Title */}
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Ready to Enhance Your Security Knowledge?
          </h2>

          {/* Subtitle */}
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            Join thousands of security professionals who rely on CyberCrime Daily 
            for verified threat intelligence, expert-driven analysis, and trusted learning resources.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">

            <a
              href="/news"
              className="bg-white shadow-md hover:shadow-lg border border-gray-200 text-blue-600 px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center gap-3 hover:-translate-y-1"
            >
              <i className="fas fa-shield-alt"></i>
              Explore Latest Threats
            </a>

            <a
              href="/blog"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-3 hover:-translate-y-1"
            >
              <i className="fas fa-book-reader"></i>
              Read Expert Analysis
            </a>

          </div>

          {/* Trust Indicators */}
          <div className="mt-14 pt-10 border-t border-gray-300/50">
            <p className="text-gray-500 mb-6 font-medium">
              Trusted by security professionals worldwide
            </p>

            <div className="flex flex-wrap justify-center items-center gap-10 opacity-90">
              <Badge label="Enterprise Security" />
              <Badge label="Threat Intelligence" />
              <Badge label="Security Research" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

/* Reusable Badge Component */
const Badge = ({ label }) => (
  <div className="text-sm font-semibold px-5 py-2 bg-white shadow-sm border border-gray-200 rounded-full text-gray-700">
    {label}
  </div>
);

export default HomeCta;
