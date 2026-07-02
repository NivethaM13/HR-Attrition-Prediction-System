from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.data_refresh_schema import (
    DataRefreshResponse,
)

from app.services.data_refresh_service import (
    manual_refresh,
    incremental_refresh,
    full_refresh,
    get_refresh_logs,
)

router = APIRouter(
    prefix="/data-refresh",
    tags=["Data Refresh"],
)


@router.post(
    "/manual",
    response_model=DataRefreshResponse,
)
def run_manual_refresh(
    db: Session = Depends(get_db),
):
    return manual_refresh(db)


@router.post(
    "/incremental",
    response_model=DataRefreshResponse,
)
def run_incremental_refresh(
    db: Session = Depends(get_db),
):
    return incremental_refresh(db)


@router.post(
    "/full",
    response_model=DataRefreshResponse,
)
def run_full_refresh(
    db: Session = Depends(get_db),
):
    return full_refresh(db)


@router.get(
    "/logs",
    response_model=list[DataRefreshResponse],
)
def refresh_logs(
    db: Session = Depends(get_db),
):
    return get_refresh_logs(db)