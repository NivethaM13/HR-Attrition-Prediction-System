from sqlalchemy.orm import Session

from app.models.retention_recommendation_model import (
    RetentionRecommendation,
)


def generate_recommendation(
    db: Session,
    employee_id: str,
    employee_name: str,
    risk_category: str,
):

    recommendations = {
        "High": (
            "Immediate one-to-one meeting, salary review, "
            "career growth plan, and retention bonus."
        ),
        "Medium": (
            "Provide mentoring, skill development, and "
            "recognition programs."
        ),
        "Low": (
            "Continue regular engagement and monitor "
            "employee satisfaction."
        ),
    }

    recommendation = recommendations.get(
        risk_category,
        "No recommendation available.",
    )

    result = RetentionRecommendation(
        employee_id=employee_id,
        employee_name=employee_name,
        risk_category=risk_category,
        recommendation=recommendation,
    )

    db.add(result)
    db.commit()
    db.refresh(result)

    return result


def get_recommendations(db: Session):

    return (
        db.query(RetentionRecommendation)
        .order_by(
            RetentionRecommendation.created_at.desc()
        )
        .all()
    )