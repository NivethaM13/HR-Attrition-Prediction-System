from sqlalchemy.orm import Session

from app.models.attrition_prediction_model import (
    AttritionPrediction,
)


def predict_employee(
    db: Session,
    employee_id: str,
    employee_name: str,
):

    prediction = "Yes"
    probability = 0.87

    if probability >= 0.75:
        risk_level = "High"
    elif probability >= 0.50:
        risk_level = "Medium"
    else:
        risk_level = "Low"

    log = AttritionPrediction(
        employee_id=employee_id,
        employee_name=employee_name,
        prediction=prediction,
        probability=probability,
        risk_level=risk_level,
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_prediction_logs(
    db: Session,
):

    return (
        db.query(AttritionPrediction)
        .order_by(
            AttritionPrediction.created_at.desc()
        )
        .all()
    )