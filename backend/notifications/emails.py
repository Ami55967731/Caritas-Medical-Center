from django.core.mail import send_mail
from django.conf import settings


def send_welcome_email(user):
    send_mail(
        subject="Welcome to Our Platform",
        message=(
            f"Hello {user.first_name or user.username},\n\n"
            "Your account has been successfully created.\n"
            "Welcome aboard!"
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user.email],
        fail_silently=False,
    )
