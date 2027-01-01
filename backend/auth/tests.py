from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken

User = get_user_model()


class RegisterViewTests(APITestCase):
    def test_register_creates_user_and_returns_public_user_details(self):
        response = self.client.post(
            reverse("register"),
            {
                "username": "newpatient",
                "email": "NewPatient@example.com",
                "password": "secure-password-123",
                "first_name": "New",
                "last_name": "Patient",
                "phone_number": "555-0100",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["message"], "Registration successful.")
        self.assertEqual(
            response.data["user"],
            {
                "id": response.data["user"]["id"],
                "username": "newpatient",
                "email": "newpatient@example.com",
                "first_name": "New",
                "last_name": "Patient",
                "account_type": User.AccountType.STUDENT_PATIENT,
            },
        )
        self.assertNotIn("password", response.data["user"])

        user = User.objects.get(username="newpatient")
        self.assertTrue(user.check_password("secure-password-123"))
        self.assertEqual(user.phone_number, "555-0100")

    def test_register_rejects_missing_required_fields(self):
        response = self.client.post(
            reverse("register"),
            {"username": "incomplete"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("message", response.data)
        self.assertFalse(User.objects.filter(username="incomplete").exists())

    def test_register_rejects_short_password(self):
        response = self.client.post(
            reverse("register"),
            {
                "username": "shortpassword",
                "email": "shortpassword@example.com",
                "password": "short",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn(
            "Password must be at least 8 characters.", response.data["message"]
        )
        self.assertFalse(User.objects.filter(username="shortpassword").exists())

    def test_register_rejects_duplicate_email_case_insensitively(self):
        User.objects.create_user(
            username="existing",
            email="existing@example.com",
            password="secure-password-123",
        )

        response = self.client.post(
            reverse("register"),
            {
                "username": "anotheruser",
                "email": "EXISTING@example.com",
                "password": "secure-password-123",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("Email already exists.", response.data["message"])
        self.assertFalse(User.objects.filter(username="anotheruser").exists())


class LogoutViewTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username="logoutuser",
            email="logoutuser@example.com",
            password="secure-password-123",
        )
        self.url = reverse("logout")
        self.client.force_authenticate(user=self.user)

    def test_logout_requires_authentication(self):
        self.client.force_authenticate(user=None)

        response = self.client.post(self.url, {}, format="json")

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_logout_requires_refresh_token(self):
        response = self.client.post(self.url, {}, format="json")

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(response.data["message"], "Refresh token is required.")

    def test_logout_blacklists_valid_refresh_token(self):
        refresh_token = RefreshToken.for_user(self.user)
        token_value = str(refresh_token)

        response = self.client.post(
            self.url,
            {"refresh": token_value},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["message"], "Logout successful.")
        with self.assertRaises(TokenError):
            RefreshToken(token_value)

    def test_logout_rejects_invalid_refresh_token(self):
        response = self.client.post(
            self.url,
            {"refresh": "not-a-valid-refresh-token"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(
            response.data["message"],
            "Invalid or expired refresh token.",
        )
