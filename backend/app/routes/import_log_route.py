from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.import_log_schema import ImportLogResponse

from app.services.import_log_service import (
    get_import_logs,
    retry_import,
)

router = APIRouter(
    prefix="/import-logs",
    tags=["Import Logs"],
)


@router.get(
    "/",
    response_model=list[ImportLogResponse],
)
def get_logs(
    db: Session = Depends(get_db),
):
    return get_import_logs(db)


@router.post(
    "/retry/{log_id}",
    response_model=ImportLogResponse,
)
def retry_failed_import(
    log_id: int,
    db: Session = Depends(get_db),
):

    log = retry_import(db, log_id)

    if log is None:
        raise HTTPException(
            status_code=404,
            detail="Import log not found",
        )

    return log