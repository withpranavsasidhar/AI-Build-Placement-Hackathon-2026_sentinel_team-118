"""
Sentinel Backend - Report Model
"""
import uuid
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, ForeignKey, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin, SoftDeleteMixin
from app.core.constants import Status

if TYPE_CHECKING:
    from app.models.user import User


class Report(Base, TimestampMixin, SoftDeleteMixin):
    """
    Report model for generated reports.
    """
    __tablename__ = "reports"

    id: Mapped[uuid.UUID] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    type: Mapped[str] = mapped_column(String(50), nullable=False)
    generated_by: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
        index=True
    )
    status: Mapped[str] = mapped_column(String(50), nullable=False, default=Status.PENDING)
    file_path: Mapped[str] = mapped_column(String(500), nullable=True)
    created_by: Mapped[str] = mapped_column(String(36), nullable=True)
    updated_by: Mapped[str] = mapped_column(String(36), nullable=True)

    # Relationships
    generated_by_user = relationship("User", back_populates="reports", lazy="select")

    # Indexes
    __table_args__ = (
        Index('idx_reports_type', 'type'),
        Index('idx_reports_status', 'status'),
        Index('idx_reports_generated_by', 'generated_by'),
    )
