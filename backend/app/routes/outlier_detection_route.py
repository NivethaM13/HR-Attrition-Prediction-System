from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.outlier_detection_schema import (
    OutlierDetectionResponse,
)

from app.services.outlier_detection_service import (
    detect_outliers,
    get_outlier_logs,
)

router = APIRouter(
    prefix="/outlier-detection",
    tags=["Outlier Detection"],
)


@router.post(
    "/detect",
    response_model=OutlierDetectionResponse,
)
def detect(
    file_name: str,
    method: str,
    db: Session = Depends(get_db),
):

    return detect_outliers(
        db,
        file_name,
        method,
    )


@router.get(
    "/logs",
    response_model=list[OutlierDetectionResponse],
)
def logs(
    db: Session = Depends(get_db),
):

    return get_outlier_logs(db)