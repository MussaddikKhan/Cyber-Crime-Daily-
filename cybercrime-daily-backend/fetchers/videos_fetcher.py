import hashlib
import time
import requests
from datetime import datetime
from models import SessionLocal
from models.videos_model import Video
import os

# ========================================================
# 🔹 Utility Functions
# ========================================================

def _hash_text(text: str) -> str:
    """Generate SHA256 hash for deduplication."""
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _format_date(date_string: str) -> str:
    """Format ISO or RSS date into '12 Nov 2025'."""
    if not date_string:
        return datetime.now().strftime("%d %b %Y")
    try:
        # YouTube format: 2025-11-12T14:25:00Z
        dt = datetime.strptime(date_string, "%Y-%m-%dT%H:%M:%SZ")
        return dt.strftime("%d %b %Y")
    except Exception:
        return datetime.now().strftime("%d %b %Y")


# ========================================================
# 🔹 YouTube API Configuration
# ========================================================

YOUTUBE_API_KEY = os.getenv("YOUTUBE_API_KEY")  # You should store this in .env
YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search"

# ✅ Trusted Cybersecurity Channels
CYBER_CHANNELS = [
    "Computerphile",
    "The Cyber Mentor",
    "NetworkChuck",
    "Null Byte",
    "HackerSploit",
    "LiveOverflow",
    "John Hammond",
    "Black Hat",
    "DEFCONConference",
    "Simplilearn",
]


# ========================================================
# 🔹 YouTube Fetcher
# ========================================================

def fetch_youtube_videos(query="cybersecurity", max_results=25):
    """
    Fetch recent cybersecurity-related videos using YouTube Data API v3.
    Falls back to search-by-keyword if API key is missing.
    """
    videos = []

    if not YOUTUBE_API_KEY:
        print("⚠️ Missing YOUTUBE_API_KEY — skipping YouTube fetch.")
        return videos

    for channel in CYBER_CHANNELS:
        print(f"🎥 Fetching from: {channel}")
        try:
            params = {
                "part": "snippet",
                "maxResults": max_results,
                "q": f"{query} {channel}",
                "type": "video",
                "key": YOUTUBE_API_KEY,
                "order": "date"
            }

            r = requests.get(YOUTUBE_SEARCH_URL, params=params, timeout=20)
            r.raise_for_status()
            data = r.json()

            for item in data.get("items", []):
                snippet = item.get("snippet", {})
                video_id = item.get("id", {}).get("videoId")
                if not video_id:
                    continue

                video = {
                    "title": snippet.get("title", "Untitled"),
                    "url": f"https://www.youtube.com/watch?v={video_id}",
                    "channel": snippet.get("channelTitle", "Unknown Channel"),
                    "description": snippet.get("description", "")[:400],
                    "thumbnail_url": snippet.get("thumbnails", {}).get("medium", {}).get("url", ""),
                    "published_at": _format_date(snippet.get("publishedAt")),
                    "category": "Cybersecurity"
                }
                videos.append(video)

            time.sleep(1)  # Respect API limits

        except requests.exceptions.RequestException as e:
            print(f"  ❌ Network error from {channel}: {e}")
            continue
        except Exception as e:
            print(f"  ❌ Error processing {channel}: {e}")
            continue

    return videos


# ========================================================
# 🔹 Database Insertion Logic
# ========================================================

def fetch_cybersecurity_videos():
    """Fetch, clean, and store cybersecurity videos."""
    session = SessionLocal()
    videos_added = 0

    try:
        print("\n🎬 Starting YouTube video fetcher...\n")

        videos = fetch_youtube_videos()
        if not videos:
            print("⚠️ No videos fetched — check API key or network.")
            return

        for video_data in videos:
            content_hash = _hash_text(video_data["title"] + video_data["url"])

            # Skip duplicates
            if session.query(Video).filter(Video.content_hash == content_hash).first():
                continue

            video = Video(
                title=video_data["title"],
                url=video_data["url"],
                channel=video_data["channel"],
                description=video_data["description"],
                thumbnail_url=video_data["thumbnail_url"],
                published_at=video_data["published_at"],
                category=video_data["category"],
                content_hash=content_hash
            )

            session.add(video)
            videos_added += 1

            if videos_added <= 3:
                print(f"  ✅ Added: {video_data['title'][:60]}...")

        session.commit()
        print(f"\n[videos_fetcher] ✅ Successfully added {videos_added} new videos.\n")

    except Exception as e:
        print(f"[videos_fetcher] ❌ Error: {e}")
        session.rollback()
    finally:
        session.close()
