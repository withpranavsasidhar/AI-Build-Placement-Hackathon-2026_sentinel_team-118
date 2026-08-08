"""
Sentinel Backend - User Model
"""
import uuid
from datetime import datetime
from typing import TYPE_CHECKING
from sqlalchemy import String, DateTime, ForeignKey, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin, SoftDeleteMixin
from app.core.constants import Role, Status

if TYPE_CHECKING:
    from app.models.investigation import Investigation
    from app.models.report import Report


class User(Base, TimestampMixin, SoftDeleteMixin):
    """
    User model for authentication and authorization.
    """
    __tablename__ = "users"

    id: Mapped[uuid.UUID] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )
    first_name: Mapped[str] = mapped_column(String(100), nullable=False)
    last_name: Mapped[str] = mapped_column(String(100), nullable=False)
    email: Mapped[str] = mapped_column(String(255), nullable=False, unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(50), nullable=False, default=Role.VIEWER)
    status: Mapped[str] = mapped_column(String(50), nullable=False, default=Status.ACTIVE)
    avatar_url: Mapped[str] = mapped_column(String(500), nullable=True)
    department: Mapped[str] = mapped_column(String(100), nullable=True)
    last_login: Mapped[datetime] = mapped_column(DateTime, nullable=True)
    organization_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("organizations.id", ondelete="SET NULL"),
        nullable=True,
        index=True
    )
    created_by: Mapped[str] = mapped_column(String(36), nullable=True)
    updated_by: Mapped[str] = mapped_column(String(36), nullable=True)

    # Relationships
    organization = relationship("Organization", back_populates="users", lazy="select")
    investigations = relationship("Investigation", back_populates="assigned_user", foreign_keys="Investigation.assigned_to", lazy="select")
    reports = relationship("Report", back_populates="generated_by_user", lazy="select")

    # Indexes
    __table_args__ = (
        Index('idx_users_email', 'email'),
        Index('idx_users_status', 'status'),
        Index('idx_users_role', 'role'),
        Index('idx_users_organization', 'organization_id'),
    )
