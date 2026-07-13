import os

from flask import Flask
from werkzeug.security import generate_password_hash

from backend.config import Config
from backend.extensions import db, cache, mail
from backend.celery_app import init_celery

# Base Directory
BASE_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..")
)


# Create Flask App
def create_app():

    app = Flask(
        __name__,
        static_folder=os.path.join(BASE_DIR, "frontend"),
        static_url_path="/static"
    )

    # Load Configuration
    app.config.from_object(Config)

    # Initialize Extensions
    db.init_app(app)
    cache.init_app(app)
    mail.init_app(app)

    # Database Initialization
    with app.app_context():

        from backend.models import User

        db.create_all()

        admin = User.query.filter_by(role="admin").first()

        if not admin:
            admin = User(
                name="Administrator",
                email="admin@gmail.com",
                password=generate_password_hash("1234"),
                role="admin",
                is_active=True
            )

            db.session.add(admin)
            db.session.commit()

            print("Default Admin Created Successfully.")

    # Register Blueprint
    from backend.routes import routes_bp

    app.register_blueprint(routes_bp)

    # Initialize Celery
    init_celery(app)

    return app