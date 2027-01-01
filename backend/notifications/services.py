from django.db import transaction

from .tasks import send_registration_notification


def notify_user_registered(user_id):
    transaction.on_commit(lambda: send_registration_notification.delay(user_id))
