from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.data_normalization_schema import (
    DataNormalizationResponse,
)

from app.services.data_normalization_service import (
    normalize_data,
    get_normalization_logs,
)

router = APIRouter(
    prefix="/data-normalization",
    tags=["Data Normalization"],
)


@router.post(
    "/normalize",
    response_model=DataNormalizationResponse,
)
def run_normalization(
    file_name: str,
    method: str,
    db: Session = Depends(get_db),
):
    return normalize_data(
        db,
        file_name,
        method,
    )


@router.get(
    "/logs",
    response_model=list[DataNormalizationResponse],
)
def normalization_logs(
    db: Session = Depends(get_db),
):
    return get_normalization_logs(db)