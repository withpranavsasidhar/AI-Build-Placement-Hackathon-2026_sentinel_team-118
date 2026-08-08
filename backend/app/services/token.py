"""
Sentinel Backend - Token Service
JWT token generation and validation
"""
from datetime import datetime, timedelta
from typing import Optional, Dict, Any
from app.core.security import create_access_token, create_refresh_token, decode_token, verify_token
from app.core.config import settings
from app.core.logging import get_logger

logger = get_logger(__name__)


class TokenService:
    """
    Service for JWT token operations.
    """

    @staticmethod
    def create_access_token(user_id: str, additional_claims: Optional[Dict[str, Any]] = None) -> str:
        """
        Create an access token for a user.

        Args:
            user_id: User ID
            additional_claims: Additional claims to include in token

        Returns:
            str: Encoded JWT access token
        """
        claims = {"sub": user_id, "type": "access"}
        if additional_claims:
            claims.update(additional_claims)
        return create_access_token(claims)

    @staticmethod
    def create_refresh_token(user_id: str) -> str:
        """
        Create a refresh token for a user.

        Args:
            user_id: User ID

        Returns:
            str: Encoded JWT refresh token
        """
        claims = {"sub": user_id, "type": "refresh"}
        return create_refresh_token(claims)

    @staticmethod
    def verify_access_token(token: str) -> Optional[Dict[str, Any]]:
        """
        Verify an access token.

        Args:
            token: JWT token to verify

        Returns:
            Optional[Dict]: Decoded token payload, or None if invalid
        """
        return verify_token(token, token_type="access")

    @staticmethod
    def verify_refresh_token(token: str) -> Optional[Dict[str, Any]]:
        """
        Verify a refresh token.

        Args:
            token: JWT token to verify

        Returns:
            Optional[Dict]: Decoded token payload, or None if invalid
        """
        return verify_token(token, token_type="refresh")

    @staticmethod
    def decode_token(token: str) -> Optional[Dict[str, Any]]:
        """
        Decode a token without verification.

        Args:
            token: JWT token to decode

        Returns:
            Optional[Dict]: Decoded token payload, or None if invalid
        """
        return decode_token(token)

    @staticmethod
    def get_token_expiry() -> int:
        """
        Get access token expiry time in seconds.

        Returns:
            int: Expiry time in seconds
        """
        return settings.access_token_expire_minutes * 60
