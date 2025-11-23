from flask import Flask, render_template
from models import SessionLocal
from models.news_model import Article
from models.books_model import Book
from models.blog_model import BlogArticle  # Changed import
from models.videos_model import Video
from flask_cors import CORS
from controllers.routes import bp as main_routes

app = Flask(__name__)

# ✅ Allow frontend (localhost:5173) to access backend
CORS(app, resources={r"/api/*": {"origins": ["http://localhost:5173", "http://127.0.0.1:5173"]}})

# Register your API routes
app.register_blueprint(main_routes)

if __name__ == "__main__":
    app.run(debug=True, port=5000)

if __name__ == "__main__":
    app.run(debug=True)

@app.route('/')
def index():
    session = SessionLocal()
    try:
        news = news = session.query(Article).order_by(Article.created_at.desc()).limit(6).all()
        books = session.query(Book).order_by(Book.created_at.desc()).limit(4).all()
        blogs = session.query(BlogArticle).order_by(BlogArticle.created_at.desc()).limit(4).all()  # Changed
        videos = session.query(Video).order_by(Video.created_at.desc()).limit(4).all()
        return render_template('index.html', news=news, books=books, blogs=blogs, videos=videos)  # Updated
    finally:
        session.close()

@app.route('/news')
def news_list():
    session = SessionLocal()
    try:
        news_list = session.query(Article).order_by(Article.published_at.desc()).all()
        return render_template('news_list.html', news_list=news_list)
    finally:
        session.close()

@app.route('/blogs')  # Changed from /articles
def blogs_list():
    session = SessionLocal()
    try:
        blogs_list = session.query(BlogArticle).order_by(BlogArticle.created_at.desc()).all()
        return render_template('blogs_list.html', blogs_list=blogs_list)  # Updated template
    finally:
        session.close()

@app.route('/books')
def books_list():
    session = SessionLocal()
    try:
        books_list = session.query(Book).order_by(Book.created_at.desc()).all()
        return render_template('books_list.html', books_list=books_list)
    finally:
        session.close()

@app.route('/videos')
def videos_list():
    session = SessionLocal()
    try:
        videos_list = session.query(Video).order_by(Video.created_at.desc()).all()
        return render_template('videos_list.html', videos_list=videos_list)
    finally:
        session.close()

if __name__ == '__main__':
    app.run(debug=True)


# pythexport DATABASE_URL = "postgresql+psycopg2://user:password@localhost/dbname"
   