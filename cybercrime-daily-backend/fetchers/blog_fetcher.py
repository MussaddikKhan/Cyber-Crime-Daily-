import feedparser
import hashlib
import time
import requests
from datetime import datetime
from bs4 import BeautifulSoup
from email.utils import parsedate_to_datetime
from models import SessionLocal
from models.blog_model import BlogArticle


# =====================================
# 🔹 Cybersecurity Blog RSS Sources
# =====================================
BLOG_FEEDS = [
    {"name": "Schneier on Security", "feed": "https://www.schneier.com/feed/", "type": "blog"},
    {"name": "Krebs on Security", "feed": "https://krebsonsecurity.com/feed/", "type": "blog"},
    {"name": "Troy Hunt", "feed": "https://feeds.feedburner.com/TroyHunt", "type": "blog"},
    {"name": "Dark Reading", "feed": "https://www.darkreading.com/rss_simple.asp", "type": "blog"},
    {"name": "Security Affairs", "feed": "https://securityaffairs.com/feed", "type": "blog"},
    {"name": "GBHackers Blog", "feed": "https://gbhackers.com/feed/", "type": "blog"},
    {"name": "The Hacker News Blogs", "feed": "https://feeds.feedburner.com/TheHackersNews", "type": "blog"},
]


# =====================================
# 🔹 Utility Functions
# =====================================

def _hash_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _clean_html(raw_html: str) -> str:
    """Strip HTML tags and return text"""
    try:
        return BeautifulSoup(str(raw_html), "html.parser").get_text().strip()
    except Exception:
        return str(raw_html)


def _format_date(date_string: str) -> str:
    """Format RSS date to '12 Nov 2025'"""
    if not date_string:
        return datetime.now().strftime("%d %b %Y")
    try:
        dt = parsedate_to_datetime(date_string)
        return dt.strftime("%d %b %Y")
    except Exception:
        return datetime.now().strftime("%d %b %Y")


def _is_valid_url(url: str) -> bool:
    return bool(url and url.startswith(("http://", "https://")))


def _extract_image(entry):
    """Extract image from RSS or webpage (fallback to og:image)"""
    # 1️⃣ From media_content or media_thumbnail
    try:
        media = entry.get("media_content") or entry.get("media_thumbnail")
        if media:
            if isinstance(media, list):
                url = media[0].get("url")
                if url and _is_valid_url(url): return url
            elif isinstance(media, dict):
                url = media.get("url")
                if url and _is_valid_url(url): return url
    except Exception:
        pass

    # 2️⃣ From HTML content or summary
    for key in ["content", "summary", "description"]:
        html = entry.get(key)
        if html:
            try:
                html_str = str(html[0].get("value")) if isinstance(html, list) else str(html)
                soup = BeautifulSoup(html_str, "html.parser")
                img = soup.find("img")
                if img and img.get("src"):
                    src = img["src"]
                    if src.startswith("//"): src = "https:" + src
                    if _is_valid_url(src): return src
            except Exception:
                pass

    # 3️⃣ Fallback: fetch <meta property="og:image"> from page
    link = entry.get("link", "")
    if _is_valid_url(link):
        try:
            r = requests.get(link, timeout=5, headers={"User-Agent": "Mozilla/5.0"})
            if r.status_code == 200:
                soup = BeautifulSoup(r.text, "html.parser")
                meta = soup.find("meta", property="og:image") or soup.find("meta", attrs={"name": "og:image"})
                if meta and meta.get("content") and _is_valid_url(meta["content"]):
                    return meta["content"]
        except Exception:
            pass

    return None


# =====================================
# 🔹 Main Blog Fetcher
# =====================================

def fetch_cybersecurity_blogs():
    """Fetch latest cybersecurity blogs and store in DB"""
    session = SessionLocal()
    blogs_added = 0
    total_sources = 0

    try:
        for feed_info in BLOG_FEEDS:
            print(f"📝 Fetching from: {feed_info['name']}")
            try:
                time.sleep(1)
                feed = feedparser.parse(feed_info["feed"])

                if feed.bozo or not feed.entries:
                    print(f"  ⚠️ Skipped {feed_info['name']} (invalid/empty)")
                    continue

                total_sources += 1
                count_here = 0

                for entry in feed.entries[:8]:
                    title = str(entry.get("title", "")).strip()
                    if not title:
                        continue

                    summary = _clean_html(entry.get("summary", entry.get("description", "")))[:500]
                    link = entry.get("link", "")
                    if not _is_valid_url(link):
                        continue

                    published_raw = entry.get("published", entry.get("updated", ""))
                    published = _format_date(published_raw)
                    image_url = _extract_image(entry)
                    content_hash = _hash_text(title + link)

                    # Skip duplicates
                    if session.query(BlogArticle).filter(BlogArticle.content_hash == content_hash).first():
                        continue

                    blog = BlogArticle(
                        title=title,
                        content=summary,
                        url=link,
                        source=feed_info["name"],
                        published_at=published,
                        category=feed_info["type"],
                        content_hash=content_hash,
                        image_url=image_url,
                    )
                    session.add(blog)
                    blogs_added += 1
                    count_here += 1

                    if count_here <= 2:
                        print(f"  ✅ Added: {title[:60]}...")

                print(f"  📊 {count_here} new blogs added from {feed_info['name']}")

            except Exception as e:
                print(f"  ❌ Error fetching from {feed_info['name']}: {str(e)[:120]}")

        session.commit()
        print(f"\n[blog_fetcher] ✅ Added {blogs_added} blogs from {total_sources} feeds.\n")

    except Exception as e:
        print(f"[blog_fetcher] ❌ Fatal Error: {e}")
        session.rollback()
    finally:
        session.close()
