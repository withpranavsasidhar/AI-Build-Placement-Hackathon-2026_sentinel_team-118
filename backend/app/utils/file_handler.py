"""
Sentinel Backend - File Upload Handler
File validation and storage utilities
"""
import os
import uuid
from typing import Tuple, Optional
from fastapi import UploadFile, HTTPException, status
from app.core.logging import get_logger

logger = get_logger(__name__)

# Allowed file extensions
ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp"}

# Maximum file size (10MB)
MAX_FILE_SIZE = 10 * 1024 * 1024

# Upload directory (absolute path)
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "uploads")


def validate_upload_file(file: UploadFile) -> Tuple[bool, Optional[str]]:
    """
    Validate uploaded file.

    Args:
        file: UploadFile instance

    Returns:
        Tuple[bool, Optional[str]]: (is_valid, error_message)
    """
    # Check file extension
    file_ext = os.path.splitext(file.filename)[1].lower()
    if file_ext not in ALLOWED_EXTENSIONS:
        return False, f"Invalid file type. Allowed types: {', '.join(ALLOWED_EXTENSIONS)}"

    # Check file size
    file.file.seek(0, 2)  # Seek to end
    file_size = file.file.tell()
    file.file.seek(0)  # Seek back to beginning

    if file_size > MAX_FILE_SIZE:
        return False, f"File size exceeds maximum limit of {MAX_FILE_SIZE / (1024 * 1024)}MB"

    # Check content type
    if file.content_type and not file.content_type.startswith("image/"):
        return False, "Invalid content type. Only images are allowed."

    return True, None


async def save_upload_file(file: UploadFile, user_id: str) -> str:
    """
    Save uploaded file to disk.

    Args:
        file: UploadFile instance
        user_id: User ID for subdirectory

    Returns:
        str: File path relative to upload directory

    Raises:
        HTTPException: If file validation fails
    """
    # Validate file
    is_valid, error_message = validate_upload_file(file)
    if not is_valid:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=error_message
        )

    # Create upload directory if it doesn't exist
    user_upload_dir = os.path.join(UPLOAD_DIR, user_id)
    os.makedirs(user_upload_dir, exist_ok=True)

    # Generate unique filename
    file_ext = os.path.splitext(file.filename)[1]
    unique_filename = f"{uuid.uuid4()}{file_ext}"
    file_path = os.path.join(user_upload_dir, unique_filename)

    # Save file
    try:
        contents = await file.read()
        with open(file_path, "wb") as f:
            f.write(contents)
    except Exception as e:
        logger.error(f"Error saving file: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error saving file"
        )

    # Return relative path for API responses
    return f"/uploads/{user_id}/{unique_filename}"


def get_file_url(file_path: str) -> str:
    """
    Get full URL for a file.

    Args:
        file_path: Relative file path

    Returns:
        str: Full URL
    """
    return file_path


def delete_file(file_path: str) -> bool:
    """
    Delete a file from disk.

    Args:
        file_path: Relative file path

    Returns:
        bool: True if deleted, False otherwise
    """
    try:
        full_path = file_path.lstrip("/")
        if os.path.exists(full_path):
            os.remove(full_path)
            return True
        return False
    except Exception as e:
        logger.error(f"Error deleting file: {e}")
        return False