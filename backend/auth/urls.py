from django.urls import path
from rest_framework import serializers
from drf_spectacular.utils import (
    OpenApiResponse,
    extend_schema,
    extend_schema_view,
    inline_serializer,
)
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import register_view, logout_view

token_pair_request = inline_serializer(
    name="TokenPairRequest",
    fields={
        "username": serializers.CharField(help_text="Account username."),
        "password": serializers.CharField(
            write_only=True,
            help_text="Account password.",
        ),
    },
)

token_pair_response = inline_serializer(
    name="TokenPairResponse",
    fields={
        "access": serializers.CharField(help_text="JWT access token."),
        "refresh": serializers.CharField(help_text="JWT refresh token."),
    },
)

token_refresh_request = inline_serializer(
    name="TokenRefreshRequest",
    fields={
        "refresh": serializers.CharField(help_text="Valid JWT refresh token."),
    },
)

refreshed_token_response = inline_serializer(
    name="RefreshedTokenResponse",
    fields={
        "access": serializers.CharField(help_text="New JWT access token."),
        "refresh": serializers.CharField(help_text="Rotated JWT refresh token."),
    },
)


@extend_schema_view(
    post=extend_schema(
        operation_id="auth_login",
        summary="Log in",
        description=(
            "Authenticate with a username and password to receive a JWT access "
            "token and refresh token."
        ),
        tags=["Authentication"],
        request=token_pair_request,
        responses={
            200: token_pair_response,
            401: OpenApiResponse(description="Invalid username or password."),
        },
    ),
)
class LoginView(TokenObtainPairView):
    pass


@extend_schema_view(
    post=extend_schema(
        operation_id="auth_refresh_token",
        summary="Refresh JWT tokens",
        description=(
            "Submit a valid refresh token to receive a new access token. "
            "Refresh-token rotation is enabled, so a new refresh token is "
            "returned and the submitted token is blacklisted."
        ),
        tags=["Authentication"],
        request=token_refresh_request,
        responses={
            200: refreshed_token_response,
            401: OpenApiResponse(description="Invalid or expired refresh token."),
        },
    ),
)
class RefreshTokenView(TokenRefreshView):
    pass


urlpatterns = [
    path("login/", LoginView.as_view(), name="login"),
    path("token/refresh/", RefreshTokenView.as_view(), name="token_refresh"),
    path("register/", register_view, name="register"),
    path("logout/", logout_view, name="logout"),
]
