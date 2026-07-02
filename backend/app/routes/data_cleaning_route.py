from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.data_cleaning_schema import (
    DataCleaningResponse,
)

from app.services.data_cleaning_service import (
    clean_data,
    get_cleaning_logs,
)

router = APIRouter(
    prefix="/data-cleaning",
    tags=["Data Cleaning"],
)


@router.post(
    "/clean",
    response_model=DataCleaningResponse,
)
def clean_dataset(
    file_name: str,
    total_records: int,
    db: Session = Depends(get_db),
):

    return clean_data(
        db,
        file_name,
        total_records,
    )


@router.get(
    "/logs",
    response_model=list[DataCleaningResponse],
)
def cleaning_logs(
    db: Session = Depends(get_db),
):

    return get_cleaning_logs(db)