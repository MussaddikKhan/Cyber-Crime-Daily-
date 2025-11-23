import React from "react";

const HomeHero = () => {
  return (
    <section className="relative bg-gradient-to-b from-white via-slate-50 to-gray-100 pt-24 pb-10 overflow-hidden">

      {/* Soft Decorative Pattern */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='10' cy='10' r='2' fill='%23cbd5e1' /%3E%3Ccircle cx='80' cy='40' r='2' fill='%23cbd5e1' /%3E%3Ccircle cx='50' cy='70' r='3' fill='%23cbd5e1' /%3E%3Ccircle cx='20' cy='90' r='1.5' fill='%23cbd5e1' /%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center py-12">

          {/* LEFT SIDE */}
          <div className="space-y-7">

            {/* Label */}
            <div className="inline-flex items-center gap-2 bg-white backdrop-blur-sm border border-gray-200 px-4 py-2 rounded-full shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-gray-700">
                Real-Time Security Intelligence
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Stay Protected in the
              <span className="block bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                Digital World
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              Your trusted source for cybersecurity news, expert analysis, and learning resources.
              Stay ahead with curated threat intelligence delivered daily.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="/news"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300 flex items-center gap-3"
              >
                <i className="fas fa-shield-alt"></i>
                Explore Threats
              </a>

              <a
                href="/blog"
                className="border-2 border-blue-600 text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 flex items-center gap-3"
              >
                <i className="fas fa-file-alt"></i>
                Read Analysis
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-gray-600 text-sm">Daily Articles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-gray-600 text-sm">Security Pros</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">24/7</div>
                <div className="text-gray-600 text-sm">Threat Monitoring</div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — Feature Cards */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">

              <div className="space-y-4">
                <Card 
                  icon="fa-newspaper"
                  color="text-blue-500"
                  title="Latest News"
                  subtitle="Real-time threats"
                />
                <Card 
                  icon="fa-file-alt"
                  color="text-indigo-500"
                  title="Expert Blogs"
                  subtitle="In-depth analysis"
                />
              </div>

              <div className="space-y-4 pt-8">
                <Card 
                  icon="fa-book"
                  color="text-red-500"
                  title="Security Books"
                  subtitle="Learning resources"
                />
                <Card 
                  icon="fa-shield-check"
                  color="text-green-500"
                  title="Threat Alerts"
                  subtitle="Live monitoring"
                />
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Soft Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-12 fill-white opacity-90"
        >
          <path d="M0,0V46.29c47.79,22.2 ..."></path>
        </svg>
      </div>

    </section>
  );
};

/** --------------------------
 *  Reusable Soft Glass Card
 * -------------------------- */
const Card = ({ icon, color, title, subtitle }) => (
  <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
    <i className={`fas ${icon} text-2xl mb-3 ${color}`}></i>
    <div className="text-gray-900 font-semibold">{title}</div>
    <div className="text-gray-500 text-sm mt-1">{subtitle}</div>
  </div>
);

export default HomeHero;
