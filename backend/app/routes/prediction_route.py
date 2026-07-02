from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.prediction_schema import (
    PredictionCreate,
    PredictionResponse,
)

from app.services.prediction_service import (
    predict_employee,
    get_predictions,
)

router = APIRouter(
    prefix="/predictions",
    tags=["Predictions"],
)


@router.post(
    "/",
    response_model=PredictionResponse,
)
def create_prediction(
    data: PredictionCreate,
    db: Session = Depends(get_db),
):
    return predict_employee(db, data)


@router.get(
    "/",
    response_model=list[PredictionResponse],
)
def list_predictions(
    db: Session = Depends(get_db),
):
    return get_predictions(db)