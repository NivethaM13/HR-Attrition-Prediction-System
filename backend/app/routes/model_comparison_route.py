from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.model_comparison_schema import (
    ModelComparisonResponse,
)

from app.services.model_comparison_service import (
    compare_models,
    get_model_logs,
)

router = APIRouter(
    prefix="/model-comparison",
    tags=["Model Comparison"],
)


@router.post(
    "/compare",
    response_model=ModelComparisonResponse,
)
def compare(
    db: Session = Depends(get_db),
):

    return compare_models(db)


@router.get(
    "/logs",
    response_model=list[ModelComparisonResponse],
)
def logs(
    db: Session = Depends(get_db),
):

    return get_model_logs(db)