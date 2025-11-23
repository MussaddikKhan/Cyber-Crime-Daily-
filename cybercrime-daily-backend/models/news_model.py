# models/news_model.py
from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from . import Base

class Article(Base):
    __tablename__ = "articles"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(1024), nullable=False)
    abstract = Column(Text)
    url = Column(String(2048), nullable=False)
    source = Column(String(255))
    published_at = Column(String(50), nullable=False)  # ✅ only Day Mon Year, e.g. "12 Nov 2025"
    category = Column(String(50), default="news")
    image_url = Column(String(2048), nullable=True)  # ✅ added image field
    created_at = Column(DateTime(timezone=True), server_default=func.now())  # for ordering only
    content_hash = Column(String(128), unique=True, nullable=True)

# Convert to dict for API
def article_to_dict(article):
    return {
        "id": article.id,
        "title": article.title,
        "abstract": article.abstract,
        "url": article.url,
        "source": article.source,
        "published_at": article.published_at,  # formatted "12 Nov 2025"
        "category": article.category,
        "image_url": article.image_url,
    }
