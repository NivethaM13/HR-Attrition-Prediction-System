from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.logistic_regression_schema import (
    LogisticRegressionResponse,
)

from app.services.logistic_regression_service import (
    train_logistic_regression,
    get_training_logs,
)

router = APIRouter(
    prefix="/logistic-regression",
    tags=["Logistic Regression"],
)


@router.post(
    "/train",
    response_model=LogisticRegressionResponse,
)
def train(
    dataset_name: str,
    db: Session = Depends(get_db),
):

    return train_logistic_regression(
        db,
        dataset_name,
    )


@router.get(
    "/logs",
    response_model=list[LogisticRegressionResponse],
)
def logs(
    db: Session = Depends(get_db),
):

    return get_training_logs(db)