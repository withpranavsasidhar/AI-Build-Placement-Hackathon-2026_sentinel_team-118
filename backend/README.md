# Sentinel Backend - Enterprise Trust Intelligence Platform

Production-ready backend foundation for the Sentinel Enterprise Trust Intelligence Platform.

## 🚀 Tech Stack

- **Python:** 3.12+
- **Framework:** FastAPI 0.104.1
- **Validation:** Pydantic v2
- **ORM:** SQLAlchemy 2.0
- **Migrations:** Alembic
- **Database:** PostgreSQL
- **Server:** Uvicorn
- **Configuration:** python-dotenv
- **Logging:** Structlog
- **Security:** PyJWT, Passlib
- **File Upload:** python-multipart
- **Cache:** Redis (prepared)
- **Tasks:** Celery (prepared)

## 📁 Project Structure

```
backend/
├── app/
│   ├── api/
│   │   └── v1/
│   │       ├── auth/          # Authentication endpoints
│   │       ├── products/      # Product analysis endpoints
│   │       ├── reviews/       # Review analysis endpoints
│   │       ├── investigations/ # Investigation endpoints
│   │       ├── analytics/     # Analytics endpoints
│   │       ├── trust/         # Trust intelligence endpoints
│   │       └── users/         # User management endpoints
│   ├── core/
│   │   ├── config.py         # Configuration management
│   │   ├── security.py       # JWT and password utilities
│   │   ├── logging.py        # Structured logging
│   │   ├── constants.py      # Application constants
│   │   └── dependencies.py   # Dependency injection
│   ├── database/
│   │   ├── session.py        # Database session management
│   │   ├── base.py           # SQLAlchemy base classes
│   │   └── migrations/       # Alembic migrations
│   ├── models/               # Database models (Phase 14)
│   ├── schemas/              # Pydantic schemas (Phase 14)
│   ├── services/             # Business logic (Phase 14)
│   ├── repositories/         # Data access layer (Phase 14)
│   ├── middleware/           # Custom middleware
│   ├── utils/                # Utility functions
│   └── ai/                   # AI modules (Phase 15)
│       ├── product_analysis/
│       ├── review_analysis/
│       ├── trust_engine/
│       ├── explainability/
│       └── decision_engine/
│   └── main.py               # Application factory
├── tests/                    # Test suite (Phase 16)
├── .env.example             # Environment variables template
├── requirements.txt          # Python dependencies
├── alembic.ini             # Alembic configuration
└── README.md               # This file
```

## 🔧 Installation

### Prerequisites

- Python 3.12+
- PostgreSQL 14+
- Redis 7+ (optional, for caching and Celery)

### Setup

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Initialize database**
   ```bash
   # Create database migrations (Phase 14)
   alembic revision --autogenerate -m "Initial migration"
   alembic upgrade head
   ```

## 🚀 Running the Application

### Development Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Production Server

```bash
uvicorn app.main:app --workers 4 --host 0.0.0.0 --port 8000
```

## 📚 API Documentation

Once the server is running, access the interactive API documentation:

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc
- **OpenAPI Schema:** http://localhost:8000/openapi.json

## 🔌 API Endpoints

### Health Check
- `GET /` - Root endpoint
- `GET /health` - Health check

### API v1 Endpoints
- `GET /api/v1/auth/health` - Auth service health
- `GET /api/v1/products/health` - Products service health
- `GET /api/v1/reviews/health` - Reviews service health
- `GET /api/v1/investigations/health` - Investigations service health
- `GET /api/v1/analytics/health` - Analytics service health
- `GET /api/v1/trust/health` - Trust service health
- `GET /api/v1/users/health` - Users service health

## 🔒 Security Features

- JWT token generation and validation
- Password hashing with bcrypt
- CORS configuration
- Request/response logging
- Error handling middleware
- Timing middleware
- Request ID tracking

## 📊 Logging

Structured logging with structlog:

- JSON format in production
- Console format in development
- Request/response logging
- Error tracking
- Performance metrics

## 🗄️ Database

### Configuration

Database connection is configured via environment variables:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/sentinel
DATABASE_POOL_SIZE=20
DATABASE_MAX_OVERFLOW=10
```

### Migrations

```bash
# Create new migration
alembic revision --autogenerate -m "Description"

# Apply migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

## 🔧 Configuration

Environment variables are managed via `app/core/config.py`:

- Application settings
- Database configuration
- Redis configuration
- Security settings
- CORS settings
- Logging configuration
- AI service settings
- File storage settings
- Email settings
- Celery settings

## 🧪 Testing

Test suite will be implemented in Phase 16.

## 🚀 Deployment

### Docker (Coming Soon)

```bash
docker build -t sentinel-backend .
docker run -p 8000:8000 sentinel-backend
```

### Environment Variables

Ensure all required environment variables are set in production:

- `DATABASE_URL` - PostgreSQL connection string
- `SECRET_KEY` - JWT secret key
- `REDIS_URL` - Redis connection string
- `CORS_ORIGINS` - Allowed CORS origins

## 📝 Development Guidelines

### Code Style

- Follow PEP 8
- Use type hints
- Write docstrings
- Keep functions focused
- Use meaningful variable names

### Error Handling

- Use custom exceptions
- Log errors appropriately
- Return proper HTTP status codes
- Provide meaningful error messages

### Security

- Never log sensitive data
- Validate all inputs
- Use parameterized queries
- Implement rate limiting
- Keep dependencies updated

## 🔄 Next Phases

- **Phase 14:** ✅ Database models, schemas, repositories, services - COMPLETED
- **Phase 15:** AI implementation (product analysis, review analysis, trust engine)
- **Phase 16:** Authentication, authorization, user management
- **Phase 17:** Business logic implementation
- **Phase 18:** Testing suite
- **Phase 19:** Performance optimization
- **Phase 20:** Production deployment

## 📄 License

Proprietary - All rights reserved

## 👥 Team

Backend Engineering Team
