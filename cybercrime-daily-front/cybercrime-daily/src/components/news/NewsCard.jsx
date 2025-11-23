export default function NewsCard({ item, index }) {
  const getGradient = (index) => {
    const gradients = [
      "from-purple-500/10 to-blue-600/10",
      "from-cyan-500/10 to-green-600/10",
      "from-blue-500/10 to-purple-600/10",
      "from-green-500/10 to-cyan-600/10"
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="group bg-gray-50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10">
      <div className="relative overflow-hidden">
        <img
          src={item.image_url}
          alt={item.title}
          className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-gradient-to-br ${getGradient(index)} opacity-60`}></div>
        <div className="absolute top-4 left-4">
          <div className="bg-black/60 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-xs font-semibold text-cyan-300">{item.source}</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-black mb-3 line-clamp-2 group-hover:text-cyan-300 transition-colors">
          {item.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {item.abstract?.slice(0, 120) || "Read more about this important cybersecurity update..."}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
          <div className="text-xs text-gray-700">
            {new Date(item.published_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </div>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 font-semibold text-sm flex items-center gap-1 transition-all group-hover:gap-2"
          >
            Read More
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}