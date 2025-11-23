# models/books_model.py
from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from . import Base

class Book(Base):
    __tablename__ = "books"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(512), nullable=False)
    author = Column(String(255))
    description = Column(Text)
    url = Column(String(2048))
    image_url = Column(String(2048), nullable=True)   # ✅ Added book cover
    source = Column(String(255))
    category = Column(String(255), default="Cybersecurity")
    content_hash = Column(String(128), unique=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self):
        return f"<Book(title='{self.title[:50]}...', source='{self.source}')>"


# Helper for JSON API
def book_to_dict(book):
    return {
        "id": book.id,
        "title": book.title,
        "author": book.author,
        "description": book.description,
        "url": book.url,
        "source": book.source,
        "category": book.category,
        "image_url": book.image_url,
    }
