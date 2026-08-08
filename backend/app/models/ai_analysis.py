"""
Sentinel Backend - AIAnalysis Model
"""
import uuid
from sqlalchemy import String, Text, ForeignKey, Numeric, JSON, Index, DateTime
from sqlalchemy.orm import Mapped, mapped_column
from app.database.base import Base, TimestampMixin, SoftDeleteMixin
from app.core.constants import Status


class AIAnalysis(Base, TimestampMixin, SoftDeleteMixin):
    """
    AIAnalysis model for AI processing records.
    """
    __tablename__ = "ai_analyses"

    id: Mapped[uuid.UUID] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )
    type: Mapped[str] = mapped_column(String(50), nullable=False)
    status: Mapped[str] = mapped_column(String(50), nullable=False, default=Status.PENDING)
    input_data: Mapped[dict] = mapped_column(JSON, nullable=True, default={})
    output_data: Mapped[dict] = mapped_column(JSON, nullable=True, default={})
    processing_time: Mapped[float] = mapped_column(Numeric(10, 3), nullable=True)
    model_used: Mapped[str] = mapped_column(String(100), nullable=True)
    created_by: Mapped[str] = mapped_column(String(36), nullable=True)
    updated_by: Mapped[str] = mapped_column(String(36), nullable=True)

    # Indexes
    __table_args__ = (
        Index('idx_ai_analyses_type', 'type'),
        Index('idx_ai_analyses_status', 'status'),
        Index('idx_ai_analyses_model_used', 'model_used'),
    )
