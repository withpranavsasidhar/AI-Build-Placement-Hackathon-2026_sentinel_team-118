"""
Sentinel Backend - User Store
In-memory user store for testing (will be replaced with database in production)
"""
from datetime import datetime

# In-memory user store for testing
_users_store = {}

def get_user_store():
    """Get the user store."""
    return _users_store
