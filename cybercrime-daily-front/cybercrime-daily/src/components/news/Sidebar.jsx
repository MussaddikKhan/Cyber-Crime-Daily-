import React from "react";

export default function Sidebar({ recent = [], top = [] }) {
  const sortedRecent = [...recent].sort(
    (a, b) => new Date(b.published_at) - new Date(a.published_at)
  );

  const topStories = [...top]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  return (
    <aside className="w-full lg:w-1/3 lg:sticky lg:top-20 self-start h-fit space-y-8">
      {/* Recent News */}
      <div className="bg-gray-30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
          <h2 className="text-xl font-bold text-black">Trending Now</h2>
        </div>
        <ul className="space-y-4">
          {sortedRecent.slice(0, 5).map((n, index) => (
            <li key={n.id} className="group">
              <a
                href={n.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-30 transition-all duration-300"
              >
                <div className="flex-shrink-0 relative">
                  <div className="w-4 h-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mt-1">
                    <span className="text-xs font-bold text-black">{index + 1}</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-black font-medium line-clamp-2 group-hover:text-cyan-300 transition-colors leading-tight mb-1">
                    {n.title}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <span>{n.source}</span>
                    <span>•</span>
                    <span>{new Date(n.published_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Top Stories */}
      <div className="bg-gray-30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
          <h2 className="text-xl font-bold text-black">Must Read</h2>
        </div>
        <ul className="space-y-4">
          {topStories.map((n) => (
            <li key={n.id} className="group">
              <a
                href={n.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-xl hover:bg-gray-30 transition-all duration-300 border-l-2 border-transparent hover:border-cyan-500 pl-4"
              >
                <p className="text-sm text-gray-700 line-clamp-2 group-hover:text-black leading-relaxed">
                  {n.title}
                </p>
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-700">
                  <span>{n.source}</span>
                  <span>•</span>
                  <span>{new Date(n.published_at).toLocaleDateString()}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Newsletter Signup */}
      <div className="bg-gradient-to-br from-cyan-50 to-blue-600/10 rounded-2xl p-6 border border-cyan-500/20">
        <div className="text-center">
          <div className="w-12 h-12 bg-cyan-300 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-black mb-2">Security Alerts</h3>
          <p className="text-gray-700 text-sm mb-4">Get the latest cybersecurity threats delivered to your inbox</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-gray-50 border border-gray-600 rounded-lg px-3 py-2 text-black text-sm placeholder-gray-400 focus:outline-none focus:border-cyan-500"
            />
            <button className="bg-cyan-500 hover:bg-cyan-600 text-black px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}