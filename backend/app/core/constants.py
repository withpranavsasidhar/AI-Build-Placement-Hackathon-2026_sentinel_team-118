"""
Sentinel Backend - Application Constants
"""
from enum import Enum


class Environment(str, Enum):
    """Application environments."""
    DEVELOPMENT = "development"
    STAGING = "staging"
    PRODUCTION = "production"


class LogLevel(str, Enum):
    """Logging levels."""
    DEBUG = "DEBUG"
    INFO = "INFO"
    WARNING = "WARNING"
    ERROR = "ERROR"
    CRITICAL = "CRITICAL"


class TokenType(str, Enum):
    """Token types."""
    ACCESS = "access"
    REFRESH = "refresh"


class Role(str, Enum):
    """User roles."""
    ADMIN = "admin"
    INVESTIGATOR = "investigator"
    ANALYST = "analyst"
    VIEWER = "viewer"


class Status(str, Enum):
    """Generic status values."""
    ACTIVE = "active"
    INACTIVE = "inactive"
    PENDING = "pending"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"


class InvestigationStatus(str, Enum):
    """Investigation status values."""
    OPEN = "open"
    IN_PROGRESS = "in_progress"
    RESOLVED = "resolved"
    ESCALATED = "escalated"
    CLOSED = "closed"


class Priority(str, Enum):
    """Priority levels."""
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class RiskLevel(str, Enum):
    """Risk classification levels."""
    TRUSTED = "trusted"
    LOW_RISK = "low_risk"
    MODERATE_RISK = "moderate_risk"
    HIGH_RISK = "high_risk"
    CRITICAL_RISK = "critical_risk"


class EvidenceStatus(str, Enum):
    """Evidence status values."""
    VERIFIED = "verified"
    PENDING = "pending"
    DISPUTED = "disputed"
    REJECTED = "rejected"


class STILStage(str, Enum):
    """STIL Pipeline stages."""
    OBSERVE = "observe"
    ANALYZE = "analyze"
    CORRELATE = "correlate"
    EVALUATE = "evaluate"
    EXPLAIN = "explain"
    VALIDATE = "validate"
    LEARN = "learn"


# API Constants
API_V1_PREFIX = "/api/v1"
API_TITLE = "Sentinel API"
API_DESCRIPTION = "Enterprise Trust Intelligence Platform API"
API_VERSION = "1.0.0"

# Pagination Defaults
DEFAULT_PAGE_SIZE = 20
MAX_PAGE_SIZE = 100

# File Upload Constants
MAX_UPLOAD_SIZE_MB = 10
ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/jpg"]
ALLOWED_DOCUMENT_TYPES = ["application/pdf"]

# AI Constants
DEFAULT_AI_CONFIDENCE_THRESHOLD = 0.7
DEFAULT_AI_BATCH_SIZE = 32
DEFAULT_AI_TIMEOUT_SECONDS = 300

# Cache Constants
DEFAULT_CACHE_TTL_SECONDS = 3600
