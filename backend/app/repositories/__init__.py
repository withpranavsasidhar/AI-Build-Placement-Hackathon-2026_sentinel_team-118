"""
Sentinel Backend - Repositories Package
Data access layer
"""
from app.repositories.base import BaseRepository
from app.repositories.user import UserRepository
from app.repositories.product import ProductRepository
from app.repositories.review import ReviewRepository
from app.repositories.investigation import InvestigationRepository
from app.repositories.evidence import EvidenceRepository
from app.repositories.analytics import AnalyticsRepository
from app.repositories.trust import TrustRepository
from app.repositories.report import ReportRepository

__all__ = [
    "BaseRepository",
    "UserRepository",
    "ProductRepository",
    "ReviewRepository",
    "InvestigationRepository",
    "EvidenceRepository",
    "AnalyticsRepository",
    "TrustRepository",
    "ReportRepository",
]
