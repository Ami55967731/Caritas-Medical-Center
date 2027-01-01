from celery import shared_task
from django.contrib.auth import get_user_model

from .emails import send_welcome_email

User = get_user_model()


@shared_task(
    autoretry_for=(Exception,),
    retry_backoff=True,
    retry_kwargs={"max_retries": 3},
)
def send_registration_notification(user_id):
    try:
        user = User.objects.get(id=user_id)
        send_welcome_email(user)

    except User.DoesNotExist:
        return "User does not exist."
