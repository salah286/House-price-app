from pydantic import BaseModel, Field


class PredictionRequest(BaseModel):
    """
    الحقول دي لازم تطابق بالظبط الأعمدة اللي اتدرب عليها الموديل
    (numeric_features + categorical_features في نوتبوك 02_model_training.ipynb)
    """
    location: str = Field(..., examples=["Downtown"])
    carpet_area_sqft: float = Field(..., gt=0, examples=[1200])
    floor_num: int = Field(..., examples=[3])
    bathroom: int = Field(..., ge=0, examples=[2])
    balcony: int = Field(..., ge=0, examples=[1])
    car_parking: int = Field(..., ge=0, examples=[1])
    furnishing: str = Field(..., examples=["Semi-Furnished"])   # "Furnished" | "Semi-Furnished" | "Unfurnished"
    transaction: str = Field(..., examples=["Resale"])          # "New Property" | "Resale"
    ownership: str = Field(..., examples=["Freehold"])
    facing: str = Field(..., examples=["East"])
    status: str = Field(default="Unknown", examples=["Ready to Move"])


class PredictionResponse(BaseModel):
    predicted_price: float


class HealthResponse(BaseModel):
    status: str
