"""
Sentinel Backend - Password Service
Password hashing and validation
"""
from typing import Optional
import hashlib
from app.core.logging import get_logger

logger = get_logger(__name__)


class PasswordService:
    """
    Service for password operations.
    """

    @staticmethod
    def hash_password(password: str) -> str:
        """
        Hash a password using SHA256.

        Args:
            password: Plain text password

        Returns:
            str: Hashed password
        """
        return hashlib.sha256(password.encode()).hexdigest()

    @staticmethod
    def verify_password(plain_password: str, hashed_password: str) -> bool:
        """
        Verify a plain password against a hashed password.

        Args:
            plain_password: Plain text password
            hashed_password: Hashed password

        Returns:
            bool: True if password matches, False otherwise
        """
        return PasswordService.hash_password(plain_password) == hashed_password

    @staticmethod
    def validate_password_strength(password: str):
        """
        Validate password strength requirements.

        Args:
            password: Password to validate

        Returns:
            Tuple[bool, Optional[str]]: (is_valid, error_message)
        """
        if len(password) < 6:
            return False, "Password must be at least 6 characters long"
        return True, None

    @staticmethod
    def validate_password_strength(password: str):
        """
        Validate password strength requirements.

        Args:
            password: Password to validate

        Returns:
            Tuple[bool, Optional[str]]: (is_valid, error_message)
        """
        if len(password) < 8:
            return False, "Password must be at least 8 characters long"
        
        if not any(c.isupper() for c in password):
            return False, "Password must contain at least one uppercase letter"
        
        if not any(c.islower() for c in password):
            return False, "Password must contain at least one lowercase letter"
        
        if not any(c.isdigit() for c in password):
            return False, "Password must contain at least one digit"
        
        if not any(c in "!@#$%^&*()_+-=[]{}|;:,.<>?`~" for c in password):
            return False, "Password must contain at least one special character"
        
        return True, None
