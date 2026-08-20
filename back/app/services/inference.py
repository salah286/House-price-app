import joblib
import numpy as np
import pandas as pd

from app.core.config import settings

_model = None  # بيتحمل مرة واحدة بس وقت startup، مش في كل request


def load_model():
    global _model
    _model = joblib.load(settings.model_path)
    return _model


def get_model():
    if _model is None:
        raise RuntimeError("الموديل لسه مش متحمل. تأكد إن load_model() اتنادت وقت الـ startup.")
    return _model


def predict_price(df: pd.DataFrame) -> float:
    """
    الموديل اتدرب على log1p(price) في نوتبوك التدريب،
    فلازم نرجّع النتيجة بـ expm1() عشان نطلع السعر الحقيقي.
    """
    model = get_model()
    pred_log = model.predict(df)
    pred_price = np.expm1(pred_log)[0]
    return float(pred_price)
