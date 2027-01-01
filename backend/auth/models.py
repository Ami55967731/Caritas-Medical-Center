from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    class AccountType(models.TextChoices):
        STUDENT_PATIENT = "student_patient", "Student/Patient"
        ADMIN = "admin", "Admin"
        MEDICAL_PERSONNEL = "medical_personnel", "Medical Personnel"

    email = models.EmailField(unique=True)

    account_type = models.CharField(
        max_length=30,
        choices=AccountType.choices,
        default=AccountType.STUDENT_PATIENT,
    )

    phone_number = models.CharField(
        max_length=20,
        blank=True,
        null=True,
    )

    def __str__(self):
        return f"{self.username} ({self.account_type})"
