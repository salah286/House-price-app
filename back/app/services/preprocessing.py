import json
import pandas as pd

from app.core.config import settings
from app.schemas.prediction import PredictionRequest

# بنحمل قايمة المواقع المسموح بيها مرة واحدة وقت الاستيراد (مش في كل request)
try:
    with open(settings.locations_path, "r", encoding="utf-8") as f:
        ALLOWED_LOCATIONS = set(json.load(f))
except FileNotFoundError:
    ALLOWED_LOCATIONS = set()


def request_to_dataframe(payload: PredictionRequest) -> pd.DataFrame:
    """
    بتحول الطلب الجاي من المستخدم لصف واحد (DataFrame) بنفس أسماء الأعمدة
    اللي اتدرب عليها الموديل بالظبط في 02_model_training.ipynb:
    numeric_features = ["carpet_area_sqft", "floor_num", "Bathroom", "Balcony", "Car Parking"]
    categorical_features = ["location_grouped", "Furnishing", "Transaction", "Ownership", "facing", "Status"]
    """
    # أي موقع مش من ضمن أعلى 50 موقع اتدرب عليهم الموديل بيتحول لـ "other" (زي ما عملنا وقت التدريب)
    location_grouped = payload.location if payload.location in ALLOWED_LOCATIONS else "other"

    row = {
        "carpet_area_sqft": payload.carpet_area_sqft,
        "floor_num": payload.floor_num,
        "Bathroom": payload.bathroom,
        "Balcony": payload.balcony,
        "Car Parking": payload.car_parking,
        "location_grouped": location_grouped,
        "Furnishing": payload.furnishing,
        "Transaction": payload.transaction,
        "Ownership": payload.ownership,
        "facing": payload.facing,
        "Status": payload.status,
    }

    return pd.DataFrame([row])
