"""应用配置管理"""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "AI-Edu Online"
    APP_VERSION: str = "0.1.0"
    DEBUG: bool = True

    DATABASE_URL: str = "postgresql://user:password@localhost:5432/ai_edu"
    REDIS_URL: str = "redis://localhost:6379/0"

    OPENAI_API_KEY: str = ""
    OPENAI_BASE_URL: str = "https://api.openai.com/v1"
    MODEL_NAME: str = "gpt-4o-mini"

    CHROMA_PERSIST_DIR: str = "./data/chroma"
    CHUNK_SIZE: int = 500
    CHUNK_OVERLAP: int = 50

    SECRET_KEY: str = "change-me-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440

    UPLOAD_DIR: str = "./data/uploads"
    MAX_UPLOAD_SIZE_MB: int = 50

    model_config = {"env_file": "configs/.env", "env_file_encoding": "utf-8"}


settings = Settings()
