"""
Sentinel Backend - Helper Functions
Common utility functions
"""
from typing import Any, Dict, List
from datetime import datetime, timezone
import re


def camel_to_snake(name: str) -> str:
    """
    Convert camelCase to snake_case.

    Args:
        name: CamelCase string

    Returns:
        str: snake_case string
    """
    s1 = re.sub('(.)([A-Z][a-z]+)', r'\1_\2', name)
    return re.sub('([a-z0-9])([A-Z])', r'\1_\2', s1).lower()


def snake_to_camel(name: str) -> str:
    """
    Convert snake_case to camelCase.

    Args:
        name: snake_case string

    Returns:
        str: camelCase string
    """
    components = name.split('_')
    return components[0] + ''.join(x.title() for x in components[1:])


def get_timestamp() -> str:
    """
    Get current ISO timestamp.

    Returns:
        str: ISO formatted timestamp
    """
    return datetime.now(timezone.utc).isoformat()


def mask_sensitive_data(data: str, mask_char: str = "*", visible_chars: int = 4) -> str:
    """
    Mask sensitive data like emails, phone numbers, etc.

    Args:
        data: Sensitive data string
        mask_char: Character to use for masking
        visible_chars: Number of characters to show at the end

    Returns:
        str: Masked data
    """
    if len(data) <= visible_chars:
        return mask_char * len(data)
    return mask_char * (len(data) - visible_chars) + data[-visible_chars:]


def sanitize_filename(filename: str) -> str:
    """
    Sanitize filename by removing potentially dangerous characters.

    Args:
        filename: Original filename

    Returns:
        str: Sanitized filename
    """
    # Remove any path separators
    filename = filename.replace('/', '').replace('\\', '')

    # Remove any non-alphanumeric characters except dots, underscores, and hyphens
    filename = re.sub(r'[^a-zA-Z0-9._-]', '', filename)

    return filename


def truncate_string(text: str, max_length: int = 100, suffix: str = "...") -> str:
    """
    Truncate string to maximum length.

    Args:
        text: Original string
        max_length: Maximum length
        suffix: Suffix to add if truncated

    Returns:
        str: Truncated string
    """
    if len(text) <= max_length:
        return text
    return text[:max_length - len(suffix)] + suffix


def deep_merge_dict(base: Dict, update: Dict) -> Dict:
    """
    Deep merge two dictionaries.

    Args:
        base: Base dictionary
        update: Dictionary to merge into base

    Returns:
        Dict: Merged dictionary
    """
    result = base.copy()
    for key, value in update.items():
        if key in result and isinstance(result[key], dict) and isinstance(value, dict):
            result[key] = deep_merge_dict(result[key], value)
        else:
            result[key] = value
    return result
