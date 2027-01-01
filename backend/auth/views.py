# accounts/views.py

from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from django.core.exceptions import ValidationError
from django.contrib.auth import get_user_model
from .services import register_user, logout_user

User = get_user_model()


@api_view(["POST"])
def register_view(request):

    try:
        user = register_user(
            username=request.data.get("username"),
            email=request.data.get("email"),
            password=request.data.get("password"),
            first_name=request.data.get("first_name"),
            last_name=request.data.get("last_name"),
            phone_number=request.data.get("phone_number"),
            account_type=request.data.get(
                "account_type",
                User.AccountType.STUDENT_PATIENT,
            ),
        )

        return Response(
            {
                "message": "Registration successful.",
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "email": user.email,
                    "first_name": user.first_name,
                    "last_name": user.last_name,
                    "account_type": user.account_type,
                },
            },
            status=status.HTTP_201_CREATED,
        )

    except ValidationError as e:
        return Response(
            {"message": e.messages},
            status=status.HTTP_400_BAD_REQUEST,
        )


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def logout_view(request):
    refresh_token = request.data.get("refresh")

    if not refresh_token:
        return Response(
            {"message": "Refresh token is required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    try:
        logout_user(refresh_token=refresh_token)

        return Response(
            {"message": "Logout successful."},
            status=status.HTTP_200_OK,
        )

    except ValueError as e:
        return Response(
            {"message": str(e)},
            status=status.HTTP_400_BAD_REQUEST,
        )
