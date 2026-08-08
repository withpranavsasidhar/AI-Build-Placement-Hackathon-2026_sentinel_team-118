"""
Sentinel Backend - Schemas Package
Pydantic schemas
"""
from app.schemas.user import (
    UserBase,
    UserCreate,
    UserUpdate,
    UserResponse,
    UserListResponse,
)
from app.schemas.organization import (
    OrganizationBase,
    OrganizationCreate,
    OrganizationUpdate,
    OrganizationResponse,
    OrganizationListResponse,
)
from app.schemas.product import (
    ProductBase,
    ProductCreate,
    ProductUpdate,
    ProductResponse,
    ProductListResponse,
)
from app.schemas.review import (
    ReviewBase,
    ReviewCreate,
    ReviewUpdate,
    ReviewResponse,
    ReviewListResponse,
)
from app.schemas.investigation import (
    InvestigationBase,
    InvestigationCreate,
    InvestigationUpdate,
    InvestigationResponse,
    InvestigationListResponse,
)
from app.schemas.evidence import (
    EvidenceBase,
    EvidenceCreate,
    EvidenceUpdate,
    EvidenceResponse,
    EvidenceListResponse,
)
from app.schemas.trust_score import (
    TrustScoreBase,
    TrustScoreCreate,
    TrustScoreUpdate,
    TrustScoreResponse,
    TrustScoreListResponse,
)
from app.schemas.ai_analysis import (
    AIAnalysisBase,
    AIAnalysisCreate,
    AIAnalysisUpdate,
    AIAnalysisResponse,
    AIAnalysisListResponse,
)
from app.schemas.report import (
    ReportBase,
    ReportCreate,
    ReportUpdate,
    ReportResponse,
    ReportListResponse,
)
from app.schemas.auth import (
    RegisterRequest,
    RegisterResponse,
    LoginRequest,
    LoginResponse,
    TokenResponse,
    RefreshTokenRequest,
    ForgotPasswordRequest,
    ForgotPasswordResponse,
    ResetPasswordRequest,
    ResetPasswordResponse,
    VerifyEmailRequest,
    VerifyEmailResponse,
    ChangePasswordRequest,
    ChangePasswordResponse,
)
from app.schemas.product_analysis import (
    ProductUploadRequest,
    ProductAnalysisRequest,
    ProductFilterRequest,
    ProductEvidenceResponse,
    ProductTrustResponse,
    ProductAnalysisResponse,
    ProductHistoryResponse,
    ProductDetailsResponse,
    AnalysisStatusResponse,
)
from app.schemas.review_analysis import (
    ReviewAnalysisRequest,
    ReviewFilterRequest,
    ReviewAnalysisResponse,
    ReviewListResponse,
)
from app.schemas.trust_intelligence import (
    TrustScoreRequest,
    TrustScoreResponse,
    TrustHistoryResponse,
)
from app.schemas.investigation_extended import (
    InvestigationCreateRequest,
    InvestigationUpdateRequest,
    InvestigationResponse,
)
from app.schemas.analytics_extended import (
    AnalyticsRequest,
    AnalyticsResponse,
    ReportRequest,
    ReportResponse,
)

__all__ = [
    # User schemas
    "UserBase",
    "UserCreate",
    "UserUpdate",
    "UserResponse",
    "UserListResponse",
    # Organization schemas
    "OrganizationBase",
    "OrganizationCreate",
    "OrganizationUpdate",
    "OrganizationResponse",
    "OrganizationListResponse",
    # Product schemas
    "ProductBase",
    "ProductCreate",
    "ProductUpdate",
    "ProductResponse",
    "ProductListResponse",
    # Review schemas
    "ReviewBase",
    "ReviewCreate",
    "ReviewUpdate",
    "ReviewResponse",
    "ReviewListResponse",
    # Investigation schemas
    "InvestigationBase",
    "InvestigationCreate",
    "InvestigationUpdate",
    "InvestigationResponse",
    "InvestigationListResponse",
    # Evidence schemas
    "EvidenceBase",
    "EvidenceCreate",
    "EvidenceUpdate",
    "EvidenceResponse",
    "EvidenceListResponse",
    # TrustScore schemas
    "TrustScoreBase",
    "TrustScoreCreate",
    "TrustScoreUpdate",
    "TrustScoreResponse",
    "TrustScoreListResponse",
    # AIAnalysis schemas
    "AIAnalysisBase",
    "AIAnalysisCreate",
    "AIAnalysisUpdate",
    "AIAnalysisResponse",
    "AIAnalysisListResponse",
    # Report schemas
    "ReportBase",
    "ReportCreate",
    "ReportUpdate",
    "ReportResponse",
    "ReportListResponse",
    # Auth schemas
    "RegisterRequest",
    "RegisterResponse",
    "LoginRequest",
    "LoginResponse",
    "TokenResponse",
    "RefreshTokenRequest",
    "ForgotPasswordRequest",
    "ForgotPasswordResponse",
    "ResetPasswordRequest",
    "ResetPasswordResponse",
    "VerifyEmailRequest",
    "VerifyEmailResponse",
    "ChangePasswordRequest",
    "ChangePasswordResponse",
    # Product Analysis schemas
    "ProductUploadRequest",
    "ProductAnalysisRequest",
    "ProductFilterRequest",
    "ProductEvidenceResponse",
    "ProductTrustResponse",
    "ProductAnalysisResponse",
    "ProductHistoryResponse",
    "ProductDetailsResponse",
    "AnalysisStatusResponse",
    # Review Analysis schemas
    "ReviewAnalysisRequest",
    "ReviewFilterRequest",
    "ReviewAnalysisResponse",
    "ReviewListResponse",
    # Trust Intelligence schemas
    "TrustScoreRequest",
    "TrustScoreResponse",
    "TrustHistoryResponse",
    # Investigation schemas
    "InvestigationCreateRequest",
    "InvestigationUpdateRequest",
    "InvestigationResponse",
    # Analytics schemas
    "AnalyticsRequest",
    "AnalyticsResponse",
    "ReportRequest",
    "ReportResponse",
]
