"""
Sentinel Backend - TrustScore Model
"""
import uuid
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, ForeignKey, Numeric, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin, SoftDeleteMixin
from app.core.constants import RiskLevel

if TYPE_CHECKING:
    from app.models.product import Product
    from app.models.review import Review


class TrustScore(Base, TimestampMixin, SoftDeleteMixin):
    """
    TrustScore model for trust intelligence.
    """
    __tablename__ = "trust_scores"

    id: Mapped[uuid.UUID] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )
    product_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("products.id", ondelete="CASCADE"),
        nullable=True,
        index=True
    )
    review_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("reviews.id", ondelete="CASCADE"),
        nullable=True,
        index=True
    )
    overall_score: Mapped[float] = mapped_column(Numeric(5, 2), nullable=False)
    confidence: Mapped[float] = mapped_column(Numeric(5, 2), nullable=True)
    risk_level: Mapped[str] = mapped_column(String(50), nullable=True, index=True)
    explanation: Mapped[str] = mapped_column(Text, nullable=True)
    created_by: Mapped[str] = mapped_column(String(36), nullable=True)
    updated_by: Mapped[str] = mapped_column(String(36), nullable=True)

    # Relationships
    product = relationship("Product", back_populates="trust_scores", lazy="select")
    review = relationship("Review", back_populates="trust_scores", lazy="select")

    # Indexes
    __table_args__ = (
        Index('idx_trust_scores_product_id', 'product_id'),
        Index('idx_trust_scores_review_id', 'review_id'),
        Index('idx_trust_scores_risk_level', 'risk_level'),
        Index('idx_trust_scores_overall_score', 'overall_score'),
    )
