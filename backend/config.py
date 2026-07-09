import os

# Project Directory
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
PROJECT_DIR = os.path.abspath(os.path.join(BASE_DIR, ".."))

class Config:

    # Flask Configuration
    SECRET_KEY = "trekking_management_secret_key"

    # SQLite Database Configuration
    SQLALCHEMY_DATABASE_URI = "sqlite:///" + os.path.join(
        PROJECT_DIR,
        "instance",
        "trekking.db"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Redis Cache Configuration
    CACHE_TYPE = "RedisCache"
    CACHE_REDIS_HOST = "localhost"
    CACHE_REDIS_PORT = 6379
    CACHE_DEFAULT_TIMEOUT = 300

    # Celery Configuration
    CELERY_BROKER_URL = "redis://localhost:6379/0"
    CELERY_RESULT_BACKEND = "redis://localhost:6379/0"