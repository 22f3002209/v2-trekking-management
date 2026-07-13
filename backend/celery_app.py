from celery import Celery

celery = Celery("trekmate")


def init_celery(app):

    celery.conf.update(
        broker_url=app.config["CELERY_BROKER_URL"],
        result_backend=app.config["CELERY_RESULT_BACKEND"],

        accept_content=app.config["CELERY_ACCEPT_CONTENT"],
        task_serializer=app.config["CELERY_TASK_SERIALIZER"],
        result_serializer=app.config["CELERY_RESULT_SERIALIZER"],

        timezone=app.config["CELERY_TIMEZONE"],
        enable_utc=app.config["CELERY_ENABLE_UTC"],

        beat_schedule=app.config["CELERY_BEAT_SCHEDULE"],
    )

    class ContextTask(celery.Task):

        def __call__(self, *args, **kwargs):

            with app.app_context():

                return self.run(*args, **kwargs)

    celery.Task = ContextTask


celery.autodiscover_tasks(["backend"])