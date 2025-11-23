import feedparser
import hashlib
import time
import cloudscraper
import requests
from datetime import datetime
from bs4 import BeautifulSoup
from email.utils import parsedate_to_datetime
from models import SessionLocal
from models.news_model import Article

# =============================================================================
# 🔹 Cyber RSS Sources (DarkReading disabled by default)
# =============================================================================
RSS_SOURCES = [
    {"name": "The Hacker News", "feed": "https://feeds.feedburner.com/TheHackersNews", "type": "news"},
    {"name": "Krebs on Security", "feed": "https://krebsonsecurity.com/feed/", "type": "news"},
    {"name": "SecurityWeek", "feed": "https://feeds.feedburner.com/securityweek", "type": "news"},
    
    # DarkReading feed freezes due to Cloudflare → use scraper for fallback
    {"name": "Dark Reading", "feed": "https://www.darkreading.com/rss_simple.asp", "type": "news", "cloudflare": True},

    {"name": "Threatpost", "feed": "https://threatpost.com/feed/", "type": "news"},
    {"name": "BleepingComputer", "feed": "https://www.bleepingcomputer.com/feed/", "type": "news"},
    {"name": "Cybersecurity News", "feed": "https://cybersecuritynews.com/feed/", "type": "news"},
    {"name": "The Record", "feed": "https://therecord.media/feed/", "type": "news"},
    {"name": "Security Affairs", "feed": "https://securityaffairs.com/feed", "type": "news"},
    {"name": "GBHackers", "feed": "https://gbhackers.com/feed/", "type": "news"},
    {"name": "HackRead", "feed": "https://www.hackread.com/feed/", "type": "news"},
    {"name": "The Cyber Express", "feed": "https://thecyberexpress.com/feed/", "type": "news"},
    {"name": "CIO India Security", "feed": "https://www.cio.com/in/category/security/feed/", "type": "news"},
    {"name": "Economic Times Cyber Security", "feed": "https://economictimes.indiatimes.com/tech/ites/cybersecurity/rssfeeds/81815192.cms", "type": "news"},
    {"name": "Inc42 Cybersecurity", "feed": "https://inc42.com/tag/cybersecurity/feed/", "type": "news"},
    {"name": "MediaNama Security", "feed": "https://www.medianama.com/tag/cybersecurity/feed/", "type": "news"},
    {"name": "YourStory Cybersecurity", "feed": "https://yourstory.com/tag/cybersecurity/feed", "type": "news"},
    {"name": "Help Net Security", "feed": "https://www.helpnetsecurity.com/feed/", "type": "news"},
    {"name": "Naked Security", "feed": "https://nakedsecurity.sophos.com/feed/", "type": "news"},
]

# Create Cloudflare bypass client
scraper = cloudscraper.create_scraper()


# =============================================================================
# 🔹 Utilities
# =============================================================================
def _hash_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()

def _clean_html(raw_html: str) -> str:
    try:
        return BeautifulSoup(str(raw_html), "html.parser").get_text().strip()
    except:
        return str(raw_html)

def _format_date(date_string: str) -> str:
    if not date_string:
        return datetime.now().strftime("%d %b %Y")
    try:
        dt = parsedate_to_datetime(date_string)
        return dt.strftime("%d %b %Y")
    except:
        return datetime.now().strftime("%d %b %Y")

def _is_valid_url(url: str) -> bool:
    return bool(url and url.startswith(("http://", "https://")))

def _sanitize_image_url(url):
    if not url:
        return ""
    if url.startswith("//"):
        url = "https:" + url
    if not url.startswith(("http://", "https://")):
        return ""
    if any(x in url for x in ["blank", "pixel", "noimage"]):
        return ""
    return url

def _safe_request(url):
    """Safe request with timeout to prevent freezing"""
    try:
        return scraper.get(url, timeout=7)
    except:
        return None


def _extract_image(entry):
    """Extract best possible image"""
    # media content
    try:
        media = entry.get("media_content") or entry.get("media_thumbnail")
        if media:
            if isinstance(media, list):
                url = media[0].get("url")
                if _is_valid_url(url): return _sanitize_image_url(url)
            if isinstance(media, dict):
                url = media.get("url")
                if _is_valid_url(url): return _sanitize_image_url(url)
    except:
        pass

    # enclosures
    enclosures = entry.get("enclosures")
    if enclosures:
        try:
            url = enclosures[0].get("href") or enclosures[0].get("url")
            if _is_valid_url(url): return _sanitize_image_url(url)
        except:
            pass

    # inside summary
    for key in ["content", "summary", "description"]:
        html = entry.get(key)
        if html:
            try:
                html_str = str(html[0]["value"]) if isinstance(html, list) else str(html)
                soup = BeautifulSoup(html_str, "html.parser")
                img = soup.find("img")
                if img and _is_valid_url(img["src"]):
                    return _sanitize_image_url(img["src"])
            except:
                continue

    # fallback: open article + check og:image
    link = entry.get("link")
    if _is_valid_url(link):
        try:
            r = _safe_request(link)
            if r and r.status_code == 200:
                soup = BeautifulSoup(r.text, "html.parser")
                meta = soup.find("meta", property="og:image")
                if meta and _is_valid_url(meta.get("content")):
                    return _sanitize_image_url(meta["content"])
        except:
            pass

    return None


# =============================================================================
# 🔹 Main Fetcher
# =============================================================================
def fetch_rss_news(session=None):
    if session is None:
        session = SessionLocal()

    articles_added = 0
    updated_images = 0
    successful_feeds = 0

    try:
        for src in RSS_SOURCES:
            print(f"📡 Fetching: {src['name']}")

            try:
                time.sleep(1)

                # Use cloudscraper for DarkReading
                if src.get("cloudflare"):
                    text = scraper.get(src["feed"], timeout=6).text
                    feed = feedparser.parse(text)
                else:
                    feed = feedparser.parse(src["feed"])

                if feed.bozo or not feed.entries:
                    print(f"  ⚠️ Skipping {src['name']} (empty/broken)")
                    continue

                successful_feeds += 1
                feed_count = 0

                entries = sorted(
                    feed.entries,
                    key=lambda e: e.get("published_parsed", time.gmtime(0)),
                    reverse=True
                )

                for entry in entries[:10]:
                    try:
                        title = entry.get("title", "").strip()
                        if not title:
                            continue

                        summary = _clean_html(entry.get("summary", ""))[:400]
                        link = entry.get("link", "")
                        if not _is_valid_url(link):
                            continue

                        published = _format_date(entry.get("published", ""))
                        image_url = _extract_image(entry)
                        content_hash = _hash_text(title + link)

                        existing = session.query(Article).filter(Article.content_hash == content_hash).first()
                        if existing:
                            if not existing.image_url and image_url:
                                existing.image_url = image_url
                                session.add(existing)
                                updated_images += 1
                            continue

                        article = Article(
                            title=title,
                            abstract=summary,
                            url=link,
                            source=src["name"],
                            published_at=published,
                            category=src["type"],
                            content_hash=content_hash,
                            image_url=image_url,
                        )

                        session.add(article)
                        feed_count += 1
                        articles_added += 1

                        if feed_count <= 2:
                            print(f"  ✅ Added: {title[:70]}")

                    except Exception as e:
                        print(f"  ❌ Entry error: {str(e)[:100]}")
                        continue

                print(f"  📊 Added {feed_count} new articles from {src['name']}\n")

            except Exception as e:
                print(f"  ❌ Feed error ({src['name']}): {str(e)[:100]}")
                continue

        session.commit()

        print("\n==============================================")
        print(f"✅ Done: {articles_added} new articles added.")
        print(f"🖼️ Updated {updated_images} missing images.")
        print("==============================================\n")

    except Exception as e:
        print(f"❌ Fatal: {e}")
        session.rollback()
    finally:
        session.close()
