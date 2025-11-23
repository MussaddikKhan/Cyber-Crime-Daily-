import sys, os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fetchers.rss_fetcher import fetch_rss_news
from fetchers.books_fetcher import fetch_cybersecurity_books
from fetchers.blog_fetcher import fetch_cybersecurity_blogs  # Changed from articles_fetcher
from fetchers.videos_fetcher import fetch_cybersecurity_videos
from models import init_db

def main():
    print("Initializing database...")
    init_db()
    
    print("\n📡 Fetching latest cyber news...")
    fetch_rss_news()
    
    print("\n📚 Fetching cybersecurity books...")
    fetch_cybersecurity_books()
    
    print("\n📝 Fetching cybersecurity blogs...")
    fetch_cybersecurity_blogs()
    
    print("\n🎥 Fetching cybersecurity videos...")
    fetch_cybersecurity_videos()
    
    print("\n✅ All data fetched successfully!")

if __name__ == "__main__":
    main()