from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.feature_engineering_schema import (
    FeatureEngineeringResponse,
)

from app.services.feature_engineering_service import (
    generate_features,
    get_feature_logs,
)

router = APIRouter(
    prefix="/feature-engineering",
    tags=["Feature Engineering"],
)


@router.post(
    "/generate",
    response_model=FeatureEngineeringResponse,
)
def generate(
    file_name: str,
    db: Session = Depends(get_db),
):
    return generate_features(
        db,
        file_name,
    )


@router.get(
    "/logs",
    response_model=list[FeatureEngineeringResponse],
)
def logs(
    db: Session = Depends(get_db),
):
    return get_feature_logs(db)