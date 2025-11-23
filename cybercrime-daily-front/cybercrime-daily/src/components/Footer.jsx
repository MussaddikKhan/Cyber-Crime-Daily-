export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 text-gray-400 mt-16">
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-accent text-2xl font-bold mb-4">Cybercrime Daily</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Stay updated with real-time cybersecurity news, blogs, books, and videos — all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-accent transition">Home</a></li>
            <li><a href="/news" className="hover:text-accent transition">News</a></li>
            <li><a href="/blogs" className="hover:text-accent transition">Blogs</a></li>
            <li><a href="/books" className="hover:text-accent transition">Books</a></li>
            <li><a href="/videos" className="hover:text-accent transition">Videos</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Resources</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-accent transition">Cyber Awareness</a></li>
            <li><a href="#" className="hover:text-accent transition">Security Tips</a></li>
            <li><a href="#" className="hover:text-accent transition">Incident Reports</a></li>
            <li><a href="#" className="hover:text-accent transition">About Us</a></li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-accent transition">
              <i className="fab fa-twitter text-2xl"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-accent transition">
              <i className="fab fa-linkedin text-2xl"></i>
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-accent transition">
              <i className="fab fa-github text-2xl"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-accent transition">
              <i className="fab fa-instagram text-2xl"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Cybercrime Daily. All rights reserved.
      </div>
    </footer>
  );
}
