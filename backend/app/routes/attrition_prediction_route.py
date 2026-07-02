from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.attrition_prediction_schema import (
    AttritionPredictionResponse,
)

from app.services.attrition_prediction_service import (
    predict_employee,
    get_prediction_logs,
)

router = APIRouter(
    prefix="/attrition-engine",
    tags=["Attrition Prediction Engine"],
)


@router.post(
    "/predict",
    response_model=AttritionPredictionResponse,
)
def predict(
    employee_id: str,
    employee_name: str,
    db: Session = Depends(get_db),
):

    return predict_employee(
        db,
        employee_id,
        employee_name,
    )


@router.get(
    "/logs",
    response_model=list[AttritionPredictionResponse],
)
def logs(
    db: Session = Depends(get_db),
):

    return get_prediction_logs(db)