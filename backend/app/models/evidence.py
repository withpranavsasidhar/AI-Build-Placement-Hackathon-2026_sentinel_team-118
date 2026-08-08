"""
Sentinel Backend - Evidence Model
"""
import uuid
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, ForeignKey, Numeric, JSON, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin, SoftDeleteMixin

if TYPE_CHECKING:
    from app.models.investigation import Investigation


class Evidence(Base, TimestampMixin, SoftDeleteMixin):
    """
    Evidence model for investigation support.
    """
    __tablename__ = "evidence"

    id: Mapped[uuid.UUID] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )
    investigation_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("investigations.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )
    type: Mapped[str] = mapped_column(String(50), nullable=False)
    source: Mapped[str] = mapped_column(String(255), nullable=True)
    confidence: Mapped[float] = mapped_column(Numeric(5, 2), nullable=True)
    meta_data: Mapped[dict] = mapped_column(JSON, nullable=True, default={})
    created_by: Mapped[str] = mapped_column(String(36), nullable=True)
    updated_by: Mapped[str] = mapped_column(String(36), nullable=True)

    # Relationships
    investigation = relationship("Investigation", back_populates="evidence", lazy="select")

    # Indexes
    __table_args__ = (
        Index('idx_evidence_investigation_id', 'investigation_id'),
        Index('idx_evidence_type', 'type'),
        Index('idx_evidence_source', 'source'),
    )
