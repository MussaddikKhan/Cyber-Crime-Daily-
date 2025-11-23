# models/videos_model.py
from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from . import Base

class Video(Base):
    __tablename__ = "videos"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(512), nullable=False)
    url = Column(String(2048), nullable=False)
    channel = Column(String(255))
    description = Column(Text)
    thumbnail_url = Column(String(2048))
    published_at = Column(String(50), nullable=False)  # ✅ formatted "12 Nov 2025"
    category = Column(String(100), default="Cybersecurity")
    content_hash = Column(String(128), unique=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self):
        return f"<Video(title='{self.title[:50]}...', channel='{self.channel}')>"


# Helper for JSON API
def video_to_dict(video):
    return {
        "id": video.id,
        "title": video.title,
        "url": video.url,
        "channel": video.channel,
        "description": video.description,
        "thumbnail_url": video.thumbnail_url,
        "published_at": video.published_at,
        "category": video.category,
    }
