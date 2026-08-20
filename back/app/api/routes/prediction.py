from fastapi import APIRouter, HTTPException

from app.schemas.prediction import PredictionRequest, PredictionResponse, HealthResponse
from app.services.preprocessing import request_to_dataframe
from app.services.inference import predict_price

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
def health():
    return {"status": "ok"}


@router.post("/predict", response_model=PredictionResponse)
def predict(payload: PredictionRequest):
    try:
        df = request_to_dataframe(payload)
        price = predict_price(df)
        return {"predicted_price": price}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"حصل خطأ أثناء التنبؤ: {str(e)}")
