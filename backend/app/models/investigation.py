"""
Sentinel Backend - Investigation Model
"""
import uuid
from datetime import datetime
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, ForeignKey, Numeric, Index, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin, SoftDeleteMixin
from app.core.constants import InvestigationStatus, Priority, RiskLevel

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.evidence import Evidence


class Investigation(Base, TimestampMixin, SoftDeleteMixin):
    """
    Investigation model for case management.
    """
    __tablename__ = "investigations"

    id: Mapped[uuid.UUID] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )
    case_number: Mapped[str] = mapped_column(String(50), nullable=False, unique=True, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=True)
    priority: Mapped[str] = mapped_column(String(50), nullable=False, default=Priority.MEDIUM)
    status: Mapped[str] = mapped_column(String(50), nullable=False, default=InvestigationStatus.OPEN)
    assigned_to: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
        index=True
    )
    risk_level: Mapped[str] = mapped_column(String(50), nullable=True)
    trust_score: Mapped[float] = mapped_column(Numeric(5, 2), nullable=True)
    created_by: Mapped[str] = mapped_column(String(36), nullable=True)
    updated_by: Mapped[str] = mapped_column(String(36), nullable=True)

    # Relationships
    assigned_user = relationship("User", back_populates="investigations", foreign_keys="Investigation.assigned_to", lazy="select")
    evidence = relationship("Evidence", back_populates="investigation", lazy="select", cascade="all, delete-orphan")

    # Indexes
    __table_args__ = (
        Index('idx_investigations_case_number', 'case_number'),
        Index('idx_investigations_status', 'status'),
        Index('idx_investigations_priority', 'priority'),
        Index('idx_investigations_risk_level', 'risk_level'),
        Index('idx_investigations_assigned_to', 'assigned_to'),
    )
