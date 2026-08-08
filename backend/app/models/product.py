"""
Sentinel Backend - Product Model
"""
import uuid
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base, TimestampMixin, SoftDeleteMixin
from app.core.constants import Status

if TYPE_CHECKING:
    from app.models.review import Review
    from app.models.trust_score import TrustScore


class Product(Base, TimestampMixin, SoftDeleteMixin):
    """
    Product model for counterfeit detection.
    """
    __tablename__ = "products"

    id: Mapped[uuid.UUID] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4()),
        index=True
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    brand: Mapped[str] = mapped_column(String(255), nullable=False)
    category: Mapped[str] = mapped_column(String(100), nullable=True)
    marketplace: Mapped[str] = mapped_column(String(100), nullable=True, index=True)
    image_url: Mapped[str] = mapped_column(String(500), nullable=True)
    description: Mapped[str] = mapped_column(Text, nullable=True)
    status: Mapped[str] = mapped_column(String(50), nullable=False, default=Status.ACTIVE)
    created_by: Mapped[str] = mapped_column(String(36), nullable=True)
    updated_by: Mapped[str] = mapped_column(String(36), nullable=True)

    # Relationships
    reviews = relationship("Review", back_populates="product", lazy="select", cascade="all, delete-orphan")
    trust_scores = relationship("TrustScore", back_populates="product", lazy="select", cascade="all, delete-orphan")

    # Indexes
    __table_args__ = (
        Index('idx_products_name', 'name'),
        Index('idx_products_brand', 'brand'),
        Index('idx_products_marketplace', 'marketplace'),
        Index('idx_products_status', 'status'),
        Index('idx_products_category', 'category'),
    )
