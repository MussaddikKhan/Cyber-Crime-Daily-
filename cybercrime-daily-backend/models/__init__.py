from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os

DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://cyber_user:cyberpass@localhost:5432/cybercrime_db')
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Import all models here
from .news_model import Article as NewsArticle
from .books_model import Book
from .blog_model import BlogArticle
from .videos_model import Video

def init_db():
    Base.metadata.create_all(bind=engine)