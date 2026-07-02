
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.model_training_schema import (
    ModelTrainingResponse,
)

from app.services.model_training_service import (
    train_model,
    get_training_logs,
)

router = APIRouter(
    prefix="/model-training",
    tags=["Model Training"],
)


@router.post(
    "/train",
    response_model=ModelTrainingResponse,
)
def train(
    dataset_name: str,
    algorithm: str,
    db: Session = Depends(get_db),
):

    return train_model(
        db,
        dataset_name,
        algorithm,
    )


@router.get(
    "/logs",
    response_model=list[ModelTrainingResponse],
)
def logs(
    db: Session = Depends(get_db),
):

    return get_training_logs(db)