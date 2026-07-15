from backend import create_app
from backend.celery_app import celery

app = create_app()