import hashlib, requests, time
from datetime import datetime
from models import SessionLocal
from models.books_model import Book

# ==========================================
# 🔥 GLOBAL TIMEOUTS (VERY IMPORTANT)
# ==========================================

REQUEST_TIMEOUT = 5          # Max wait per API request
MAX_TOTAL_TIME = 30          # Max total fetcher run time
start_time = time.time()

def check_time():
    if time.time() - start_time > MAX_TOTAL_TIME:
        print("⏳ Max time reached, stopping fetch...")
        return True
    return False

# ==========================================
# 🔹 UTILITIES
# ==========================================

def _hash(text: str) -> str:
    return hashlib.sha256(text.encode()).hexdigest()

def _is_valid_url(url: str) -> bool:
    return isinstance(url, str) and url.startswith(("http://", "https://"))

def _clean_image_url(url: str) -> str:
    if not url: 
        return None

    if "googleapis.com" in url:
        url = url.replace("zoom=1", "zoom=0").replace("&printsec=frontcover", "")

    if "covers.openlibrary" in url:
        url = url.replace("-S.jpg", "-L.jpg").replace("-M.jpg", "-L.jpg")

    return url

def _verify_image_url(url: str) -> bool:
    try:
        res = requests.head(url, timeout=REQUEST_TIMEOUT, allow_redirects=True)
        return res.status_code == 200 and "image" in res.headers.get("content-type", "")
    except:
        return False

# ==========================================
# 🔹 STRICT ADD BOOK LOGIC
# ==========================================

def _add_book(session, title, author, desc, url, source, image_url=None, category="Cybersecurity"):
    
    if not title or not desc or len(desc.strip()) < 20:
        return 0

    if not image_url or not _is_valid_url(image_url):
        return 0

    image_url = _clean_image_url(image_url)

    if not _verify_image_url(image_url):
        return 0

    h = _hash(title + url)
    if session.query(Book).filter(Book.content_hash == h).first():
        return 0

    book = Book(
        title=title.strip(),
        author=author or "Unknown Author",
        description=desc[:1000],
        url=url,
        source=source,
        image_url=image_url,
        category=category,
        content_hash=h,
        created_at=datetime.now()
    )

    session.add(book)
    return 1

# ==========================================
# 🔹 CATEGORY MAPPING
# ==========================================

CATEGORY_MAP = {
    "cybersecurity": "Cyber Defense",
    "network security": "Network Security",
    "ethical hacking": "Ethical Hacking",
    "cryptography": "Cryptography",
    "digital forensics": "Incident Response",
    "cyber defense": "Cyber Defense",
}

SUBJECT_CATEGORY = {
    "computer_security": "Cyber Defense",
    "network_security": "Network Security",
    "cryptography": "Cryptography",
    "digital_forensics": "Incident Response",
}

# ==========================================
# 🔥 GOOGLE BOOKS (FASTEST & BEST SOURCE)
# ==========================================

def fetch_from_google():
    print("📘 Google Books…")
    books = []

    queries = [
        "cybersecurity",
        "network security",
        "ethical hacking",
        "digital forensics",
        "cryptography"
    ]

    for q in queries:
        if check_time(): break

        try:
            url = f"https://www.googleapis.com/books/v1/volumes?q={q}&maxResults=25"
            data = requests.get(url, timeout=REQUEST_TIMEOUT).json()

            category = CATEGORY_MAP.get(q, "Cybersecurity")

            for item in data.get("items", []):
                info = item.get("volumeInfo", {})
                if not info.get("title"):
                    continue

                img = info.get("imageLinks", {})
                image_url = (
                    img.get("extraLarge") or
                    img.get("large") or
                    img.get("medium") or
                    img.get("thumbnail")
                )

                desc = info.get("description") or info.get("subtitle") or ""
                if not desc:
                    continue

                books.append({
                    "title": info["title"],
                    "author": ", ".join(info.get("authors", [])),
                    "desc": desc,
                    "url": info.get("infoLink"),
                    "source": "Google Books",
                    "image_url": image_url,
                    "category": category
                })

        except Exception as e:
            print("❌ Google error:", e)

    return books

# ==========================================
# 🔥 OPENLIBRARY (FAST, RELIABLE IMAGES)
# ==========================================

def fetch_from_openlibrary():
    print("📗 OpenLibrary…")
    books = []

    subjects = ["computer_security", "network_security", "cryptography", "digital_forensics"]

    for subject in subjects:
        if check_time(): break

        try:
            url = f"https://openlibrary.org/subjects/{subject}.json?limit=25"
            data = requests.get(url, timeout=REQUEST_TIMEOUT).json()

            category = SUBJECT_CATEGORY.get(subject, "Cybersecurity")

            for w in data.get("works", []):
                title = w.get("title")
                if not title:
                    continue

                cover_id = w.get("cover_id")
                if not cover_id:
                    continue

                image_url = f"https://covers.openlibrary.org/b/id/{cover_id}-L.jpg"

                authors = [a.get("name") for a in w.get("authors", [])]

                desc = ""
                if w.get("first_sentence"):
                    desc = w["first_sentence"]["value"] if isinstance(w["first_sentence"], dict) else w["first_sentence"]

                if not desc:
                    desc = "This book provides insights related to cybersecurity."

                books.append({
                    "title": title,
                    "author": ", ".join(authors),
                    "desc": desc,
                    "url": f"https://openlibrary.org{w.get('key')}",
                    "source": "Open Library",
                    "image_url": image_url,
                    "category": category
                })

        except Exception as e:
            print("❌ OpenLibrary error:", e)

    return books

# ==========================================
# 🔹 MAIN FETCHER
# ==========================================

def fetch_cybersecurity_books():
    session = SessionLocal()
    added = 0

    sources = [fetch_from_google, fetch_from_openlibrary]

    try:
        for src in sources:
            if check_time():
                break

            print(f"\n🔄 Running {src.__name__}...")
            books = src()
            print(f"📚 Found: {len(books)} books")

            count = 0
            for b in books:
                count += _add_book(session, **b)

            session.commit()
            added += count
            print(f"✅ Added {count} books")

    except Exception as e:
        print("❌ Fatal error:", e)
        session.rollback()

    finally:
        session.close()

    print(f"\n🎉 TOTAL BOOKS ADDED: {added}\n")

if __name__ == "__main__":
    fetch_cybersecurity_books()
