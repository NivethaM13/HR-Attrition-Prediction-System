from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.random_forest_schema import (
    RandomForestResponse,
)

from app.services.random_forest_service import (
    train_random_forest,
    get_random_forest_logs,
)

router = APIRouter(
    prefix="/random-forest",
    tags=["Random Forest"],
)


@router.post(
    "/train",
    response_model=RandomForestResponse,
)
def train(
    dataset_name: str,
    db: Session = Depends(get_db),
):

    return train_random_forest(
        db,
        dataset_name,
    )


@router.get(
    "/logs",
    response_model=list[RandomForestResponse],
)
def logs(
    db: Session = Depends(get_db),
):

    return get_random_forest_logs(db)