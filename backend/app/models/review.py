"""
Sentinel Backend - Review Model
"""
import uuid
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, Integer, ForeignKey, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin, SoftDeleteMixin
from app.core.constants import Status

if TYPE_CHECKING:
    from app.models.product import Product
    from app.models.trust_score import TrustScore


class Review(Base, TimestampMixin, SoftDeleteMixin):
    """
    Review model for authenticity analysis.
    """
    __tablename__ = "reviews"

    id: Mapped[uuid.UUID] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )
    product_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("products.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )
    review_text: Mapped[str] = mapped_column(Text, nullable=False)
    rating: Mapped[int] = mapped_column(Integer, nullable=True)
    language: Mapped[str] = mapped_column(String(10), nullable=True)
    source: Mapped[str] = mapped_column(String(100), nullable=True)
    status: Mapped[str] = mapped_column(String(50), nullable=False, default=Status.ACTIVE)
    created_by: Mapped[str] = mapped_column(String(36), nullable=True)
    updated_by: Mapped[str] = mapped_column(String(36), nullable=True)

    # Relationships
    product = relationship("Product", back_populates="reviews", lazy="select")
    trust_scores = relationship("TrustScore", back_populates="review", lazy="select", cascade="all, delete-orphan")

    # Indexes
    __table_args__ = (
        Index('idx_reviews_product_id', 'product_id'),
        Index('idx_reviews_rating', 'rating'),
        Index('idx_reviews_status', 'status'),
        Index('idx_reviews_source', 'source'),
    )
