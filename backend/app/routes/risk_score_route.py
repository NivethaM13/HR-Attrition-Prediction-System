from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.risk_score_schema import (
    RiskScoreResponse,
)

from app.services.risk_score_service import (
    calculate_risk_score,
    get_risk_logs,
)

router = APIRouter(
    prefix="/risk-score",
    tags=["Risk Score"],
)


@router.post(
    "/calculate",
    response_model=RiskScoreResponse,
)
def calculate(
    employee_id: str,
    employee_name: str,
    db: Session = Depends(get_db),
):

    return calculate_risk_score(
        db,
        employee_id,
        employee_name,
    )


@router.get(
    "/logs",
    response_model=list[RiskScoreResponse],
)
def logs(
    db: Session = Depends(get_db),
):

    return get_risk_logs(db)