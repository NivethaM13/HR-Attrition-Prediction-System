from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.xgboost_schema import (
    XGBoostResponse,
)

from app.services.xgboost_service import (
    train_xgboost,
    get_xgboost_logs,
)

router = APIRouter(
    prefix="/xgboost",
    tags=["XGBoost"],
)


@router.post(
    "/train",
    response_model=XGBoostResponse,
)
def train(
    dataset_name: str,
    db: Session = Depends(get_db),
):

    return train_xgboost(
        db,
        dataset_name,
    )


@router.get(
    "/logs",
    response_model=list[XGBoostResponse],
)
def logs(
    db: Session = Depends(get_db),
):

    return get_xgboost_logs(db)