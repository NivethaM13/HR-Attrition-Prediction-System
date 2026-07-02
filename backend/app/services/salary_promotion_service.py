from sqlalchemy.orm import Session

from app.models.salary_promotion_model import (
    SalaryPromotionRecommendation,
)


def generate_salary_recommendation(
    db: Session,
    employee_id: str,
    employee_name: str,
    current_salary: int,
    risk_category: str,
):

    increment = {
        "High": 20,
        "Medium": 10,
        "Low": 5,
    }

    increase = increment.get(risk_category, 5)

    suggested_salary = int(
        current_salary + (current_salary * increase / 100)
    )

    promotion = (
        "Recommended"
        if risk_category == "High"
        else "Under Review"
    )

    insight = (
        f"Suggested {increase}% salary revision to improve employee retention."
    )

    recommendation = SalaryPromotionRecommendation(
        employee_id=employee_id,
        employee_name=employee_name,
        current_salary=current_salary,
        suggested_salary=suggested_salary,
        promotion=promotion,
        retention_insight=insight,
    )

    db.add(recommendation)
    db.commit()
    db.refresh(recommendation)

    return recommendation


def get_salary_recommendations(db: Session):

    return (
        db.query(SalaryPromotionRecommendation)
        .order_by(
            SalaryPromotionRecommendation.created_at.desc()
        )
        .all()
    )