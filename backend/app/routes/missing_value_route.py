from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.missing_value_schema import (
    MissingValueResponse,
)

from app.services.missing_value_service import (
    handle_missing_values,
    get_missing_value_logs,
)

router = APIRouter(
    prefix="/missing-values",
    tags=["Missing Values"],
)


@router.post(
    "/handle",
    response_model=MissingValueResponse,
)
def handle_values(
    file_name: str,
    method: str,
    db: Session = Depends(get_db),
):

    return handle_missing_values(
        db,
        file_name,
        method,
    )


@router.get(
    "/logs",
    response_model=list[MissingValueResponse],
)
def get_logs(
    db: Session = Depends(get_db),
):

    return get_missing_value_logs(db)