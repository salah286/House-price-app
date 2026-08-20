from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """
    إعدادات التطبيق. بتتقرأ تلقائيًا من ملف .env الموجود في نفس مجلد backend/
    """
    model_path: str = "models/house_price.pkl"
    locations_path: str = "models/locations.json"
    cors_origins: str = "http://localhost:5173"

    class Config:
        env_file = ".env"


settings = Settings()
