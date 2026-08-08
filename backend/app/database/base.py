"""
Sentinel Backend - Database Base
SQLAlchemy declarative base and common imports
"""
try:
    from sqlalchemy import DateTime, func, text, String as SQLString
    from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
    from datetime import datetime

    class Base(DeclarativeBase):
        """
        Base class for all SQLAlchemy models.
        Includes common fields and functionality.
        """
        pass

    class TimestampMixin:
        """
        Mixin class for timestamp fields.
        Adds created_at and updated_at fields to models.
        """
        created_at: Mapped[datetime] = mapped_column(
            DateTime(timezone=True),
            server_default=func.now(),
            nullable=False,
            index=True
        )
        updated_at: Mapped[datetime] = mapped_column(
            DateTime(timezone=True),
            server_default=func.now(),
            onupdate=func.now(),
            nullable=False
        )

    class SoftDeleteMixin:
        """
        Mixin class for soft delete functionality.
        Adds deleted_at field to models.
        """
        deleted_at: Mapped[datetime] = mapped_column(
            DateTime(timezone=True),
            nullable=True,
            index=True
        )
except ImportError:
    # Placeholder if SQLAlchemy is not available
    Base = None
    TimestampMixin = None
    SoftDeleteMixin = None
