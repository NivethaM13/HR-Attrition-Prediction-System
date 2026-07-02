from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.salary_promotion_schema import (
    SalaryPromotionResponse,
)

from app.services.salary_promotion_service import (
    generate_salary_recommendation,
    get_salary_recommendations,
)

router = APIRouter(
    prefix="/salary-promotion",
    tags=["Salary & Promotion"],
)


@router.post(
    "/generate",
    response_model=SalaryPromotionResponse,
)
def generate(
    employee_id: str,
    employee_name: str,
    current_salary: int,
    risk_category: str,
    db: Session = Depends(get_db),
):

    return generate_salary_recommendation(
        db,
        employee_id,
        employee_name,
        current_salary,
        risk_category,
    )


@router.get(
    "/history",
    response_model=list[SalaryPromotionResponse],
)
def history(
    db: Session = Depends(get_db),
):

    return get_salary_recommendations(db)