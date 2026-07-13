import os

from celery.schedules import crontab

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

    CELERY_ACCEPT_CONTENT = ["json"]
    CELERY_TASK_SERIALIZER = "json"
    CELERY_RESULT_SERIALIZER = "json"

    CELERY_TIMEZONE = "Asia/Kolkata"
    CELERY_ENABLE_UTC = False

    # Mail Configuration
    MAIL_SERVER = "smtp.gmail.com"
    MAIL_PORT = 587
    MAIL_USE_TLS = True

    MAIL_USERNAME = "hmsprojectv2@gmail.com"
    MAIL_PASSWORD = "thhh sdzg meay esze"
    MAIL_DEFAULT_SENDER = MAIL_USERNAME


    CELERY_BEAT_SCHEDULE = {

        "daily-trek-reminder": {
            "task": "backend.tasks.daily_trek_reminder",

            "schedule": crontab(hour=8, minute=0)
        },

        "monthly-admin-report": {
            "task": "backend.tasks.monthly_admin_report",

            "schedule": crontab(day_of_month=1, hour=9, minute=0)
        },

    }