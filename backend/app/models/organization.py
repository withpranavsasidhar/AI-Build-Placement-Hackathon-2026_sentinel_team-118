"""
Sentinel Backend - Organization Model
"""
import uuid
from sqlalchemy import String, JSON, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin, SoftDeleteMixin


class Organization(Base, TimestampMixin, SoftDeleteMixin):
    """
    Organization model for multi-tenant support.
    """
    __tablename__ = "organizations"

    id: Mapped[uuid.UUID] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    slug: Mapped[str] = mapped_column(String(100), nullable=False, unique=True, index=True)
    logo: Mapped[str] = mapped_column(String(500), nullable=True)
    industry: Mapped[str] = mapped_column(String(100), nullable=True)
    timezone: Mapped[str] = mapped_column(String(50), nullable=False, default="UTC")
    settings: Mapped[dict] = mapped_column(JSON, nullable=True, default={})
    created_by: Mapped[str] = mapped_column(String(36), nullable=True)
    updated_by: Mapped[str] = mapped_column(String(36), nullable=True)

    # Relationships
    users = relationship("User", back_populates="organization")

    # Indexes
    __table_args__ = (
        Index('idx_organizations_slug', 'slug'),
        Index('idx_organizations_name', 'name'),
    )
