from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.retention_recommendation_schema import (
    RetentionRecommendationResponse,
)

from app.services.retention_recommendation_service import (
    generate_recommendation,
    get_recommendations,
)

router = APIRouter(
    prefix="/retention-recommendation",
    tags=["Retention Recommendation"],
)


@router.post(
    "/generate",
    response_model=RetentionRecommendationResponse,
)
def generate(
    employee_id: str,
    employee_name: str,
    risk_category: str,
    db: Session = Depends(get_db),
):

    return generate_recommendation(
        db,
        employee_id,
        employee_name,
        risk_category,
    )


@router.get(
    "/history",
    response_model=list[RetentionRecommendationResponse],
)
def history(
    db: Session = Depends(get_db),
):

    return get_recommendations(db)