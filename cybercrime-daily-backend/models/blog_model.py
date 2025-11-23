# models/blog_model.py
from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from . import Base

class BlogArticle(Base):
    __tablename__ = "blog_articles"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(1024), nullable=False)
    content = Column(Text)
    url = Column(String(2048), nullable=False)
    source = Column(String(255))
    published_at = Column(String(50), nullable=False)  # ✅ "12 Nov 2025"
    category = Column(String(100), default="blog")
    image_url = Column(String(2048), nullable=True)     # ✅ Added image field
    content_hash = Column(String(128), unique=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self):
        return f"<BlogArticle(title='{self.title[:50]}...', source='{self.source}')>"


# Helper for API/React frontend
def blog_to_dict(blog):
    return {
        "id": blog.id,
        "title": blog.title,
        "content": blog.content,
        "url": blog.url,
        "source": blog.source,
        "published_at": blog.published_at,  # formatted as "12 Nov 2025"
        "category": blog.category,
        "image_url": blog.image_url,
    }
