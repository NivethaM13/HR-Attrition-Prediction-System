from sqlalchemy.orm import Session

from app.models.risk_score_model import RiskScore


def calculate_risk_score(
    db: Session,
    employee_id: str,
    employee_name: str,
):

    risk_score = 82.5

    if risk_score >= 75:
        risk_category = "High"
    elif risk_score >= 50:
        risk_category = "Medium"
    else:
        risk_category = "Low"

    log = RiskScore(
        employee_id=employee_id,
        employee_name=employee_name,
        risk_score=risk_score,
        risk_category=risk_category,
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_risk_logs(db: Session):

    return (
        db.query(RiskScore)
        .order_by(RiskScore.created_at.desc())
        .all()
    )