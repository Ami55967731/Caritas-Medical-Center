# accounts/services.py

from django.contrib.auth import get_user_model
from django.db import IntegrityError, transaction
from django.core.exceptions import ValidationError
from notifications.services import notify_user_registered

User = get_user_model()


def register_user(
    *,
    username: str,
    email: str,
    password: str,
    first_name: str | None = None,
    last_name: str | None = None,
    phone_number=None,
    account_type=User.AccountType.STUDENT_PATIENT,
):
    """
    Register a new user.

    Returns:
        User instance on success.

    Raises:
        ValidationError if registration fails.
    """

    # Validate required fields
    if not username or not email or not password:
        raise ValidationError("Username, email and password are required.")

    email = email.strip().lower()
    username = username.strip()

    # Validate account type
    allowed_types = [
        User.AccountType.STUDENT_PATIENT,
        User.AccountType.MEDICAL_PERSONNEL,
    ]

    if account_type not in allowed_types:
        raise ValidationError("Invalid account type.")

    # Check existing email
    if User.objects.filter(email__iexact=email).exists():
        raise ValidationError("Email already exists.")

    # Validate password
    if len(password) < 8:
        raise ValidationError("Password must be at least 8 characters.")

    try:
        with transaction.atomic():
            user = User.objects.create_user(
                username=username,
                email=email,
                password=password,
                first_name=first_name,
                last_name=last_name,
                phone_number=phone_number,
                account_type=account_type,
            )

        transaction.on_commit(lambda: notify_user_registered(user.id))

        return user

    except IntegrityError:
        raise ValidationError("A user with these details already exists.")
