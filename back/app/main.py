from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.routes.prediction import router as prediction_router
from app.services.inference import load_model
from app.utils.logging_config import setup_logging

logger = setup_logging()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # بيحصل مرة واحدة بس وقت تشغيل السيرفر (مش في كل request)
    logger.info("تحميل الموديل...")
    load_model()
    logger.info("الموديل اتحمل بنجاح.")
    yield
    logger.info("إيقاف السيرفر.")


app = FastAPI(title="House Price Prediction API", lifespan=lifespan)

origins = [o.strip() for o in settings.cors_origins.split(",")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prediction_router)
