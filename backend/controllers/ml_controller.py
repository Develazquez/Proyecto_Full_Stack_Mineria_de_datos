from fastapi import APIRouter, HTTPException
from models.schemas import GameFeatures, RegressionResponse, ClassificationResponse
from services.ml_service import MLService

router = APIRouter(tags=["Machine Learning"])
ml_service = MLService()

@router.post("/predict/regression", response_model=RegressionResponse)
def predict_owners(features: GameFeatures):
    try:
        prediction = ml_service.predict_regression(features)
        return {"predicted_owners": prediction, "message": "Predicción calculada exitosamente"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/predict/classification", response_model=ClassificationResponse)
def predict_success(features: GameFeatures):
    try:
        is_success, prob = ml_service.predict_classification(features)
        return {
            "is_highly_successful": is_success,
            "probability": prob,
            "message": "Clasificación exitosa"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
