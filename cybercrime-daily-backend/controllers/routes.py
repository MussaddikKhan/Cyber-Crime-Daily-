from flask import Blueprint, jsonify, request
from datetime import datetime
from models import SessionLocal
from models.news_model import Article
from models.books_model import Book
from models.videos_model import Video
from models.blog_model import BlogArticle, blog_to_dict

import google.generativeai as genai
import json

bp = Blueprint("main", __name__)

# ============================================================
# 🔹 SERIALIZERS
# ============================================================

def news_to_dict(n):
    return {
        "id": n.id,
        "title": n.title,
        "abstract": n.abstract,
        "url": n.url,
        "source": n.source,
        "published_at": n.published_at,
        "image_url": getattr(n, "image_url", None),
    }


def book_to_dict(b):
    return {
        "id": b.id,
        "title": b.title,
        "author": b.author,
        "description": b.description,
        "url": b.url,
        "source": b.source,
        "category": b.category,
        "image_url": b.image_url,
        "published_at": b.created_at.strftime("%b %d, %Y") if b.created_at else None,
    }


def video_to_dict(v):
    return {
        "id": v.id,
        "title": v.title,
        "url": v.url,
        "channel": v.channel,
        "description": v.description,
        "thumbnail_url": v.thumbnail_url,
        "published_at": v.published_at,
    }


# ============================================================
# 🔹 HOME API
# ============================================================

@bp.route("/api/home", methods=["GET"])
def home_data():
    session = SessionLocal()
    try:
        news = (
            session.query(Article)
            .filter(Article.category == "news")
            .order_by(Article.published_at.desc())
            .limit(10)
            .all()
        )

        books = session.query(Book).order_by(Book.created_at.desc()).limit(5).all()
        videos = session.query(Video).order_by(Video.created_at.desc()).limit(5).all()

        return jsonify({
            "news": [news_to_dict(n) for n in news],
            "books": [book_to_dict(b) for b in books],
            "videos": [video_to_dict(v) for v in videos],
        })
    finally:
        session.close()


# ============================================================
# 🔹 NEWS API
# ============================================================

def parse_dmy(date_str):
    try:
        return datetime.strptime(date_str, "%d %b %Y")
    except:
        return datetime.min


@bp.route("/api/news", methods=["GET"])
def get_news():
    session = SessionLocal()
    try:
        articles = session.query(Article).filter(Article.category == "news").all()
        results = [news_to_dict(a) for a in articles]
        results.sort(key=lambda x: parse_dmy(x["published_at"]), reverse=True)
        return jsonify(results)
    finally:
        session.close()


# ============================================================
# 🔹 BOOKS API
# ============================================================

@bp.route("/api/books", methods=["GET"])
def get_books():
    session = SessionLocal()
    try:
        books = (
            session.query(Book)
            .filter(Book.image_url.isnot(None))
            .filter(Book.image_url != "")
            .order_by(Book.created_at.desc())
            .limit(100)
            .all()
        )
        return jsonify([book_to_dict(b) for b in books])
    finally:
        session.close()


# ============================================================
# 🔹 VIDEOS API
# ============================================================

@bp.route("/api/videos", methods=["GET"])
def get_videos():
    session = SessionLocal()
    try:
        videos = session.query(Video).order_by(Video.created_at.desc()).limit(100).all()
        return jsonify([video_to_dict(v) for v in videos])
    finally:
        session.close()


# ============================================================
# 🔹 BLOGS API
# ============================================================

@bp.route("/api/blogs", methods=["GET"])
def get_blogs():
    session = SessionLocal()
    try:
        blogs = (
            session.query(BlogArticle)
            .filter(BlogArticle.category == "blog")
            .filter(BlogArticle.image_url.isnot(None))
            .order_by(BlogArticle.published_at.desc())
            .limit(100)
            .all()
        )
        return jsonify([blog_to_dict(b) for b in blogs])
    finally:
        session.close()


# ============================================================
# 🔹 GEMINI 2.5 FLASH — CYBERCRIME ANALYZER (ONLY ONE FUNCTION NOW)
# ============================================================

GEMINI_API_KEY = "YOUR_API_KEY"
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-2.5-flash")

@bp.route("/api/analyze", methods=["POST"])
def analyze_crime():
    data = request.get_json()
    query = data.get("query", "")
    mode = data.get("mode", "percent")

    prompt = f"""
    You are an AI that MUST output ONLY valid JSON.

    Output EXACTLY in this structure (BUT keys inside objects can be anything):

    {{
      "crime": "string",
      "year": 2023,
      "summary": "2–3 lines max.",
      "affected_devices": {{
         "dynamic_key_1": 0,
         "dynamic_key_2": 0
      }},
      "financial_loss": {{
         "dynamic_key_1": 0,
         "dynamic_key_2": 0
      }}
    }}

    RULES:
    - DO NOT rename the top-level fields.
    - Inside affected_devices and financial_loss, you are ALLOWED to create ANY keys depending on the crime.
    - If mode = "percent", values MUST be 0–100.
    - Percent numbers must be integers.
    - If mode = "numbers", use real-world numeric values.
    - NO extra text. ONLY JSON.
    
    USER QUERY: "{query}"
    MODE: "{mode}"
    """

    try:
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )

        raw = json.loads(response.text)

        cleaned = {
            "crime": raw.get("crime", ""),
            "year": raw.get("year", 2024),
            "summary": raw.get("summary", ""),
            "affected_devices": raw.get("affected_devices", {}),
            "financial_loss": raw.get("financial_loss", {}),
        }

        return jsonify(cleaned)

    except Exception as e:
        print("Gemini Error:", e)
        return jsonify({"error": "Gemini failed", "details": str(e)}), 500
