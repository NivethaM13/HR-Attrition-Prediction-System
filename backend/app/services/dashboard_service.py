from sqlalchemy.orm import Session

from app.models.attrition_prediction_model import AttritionPrediction
from app.models.risk_score_model import RiskScore
from app.models.model_comparison_model import ModelComparison


def get_dashboard_summary(db: Session):

    total_predictions = db.query(AttritionPrediction).count()

    high_risk = (
        db.query(RiskScore)
        .filter(RiskScore.risk_category == "High")
        .count()
    )

    latest_model = (
        db.query(ModelComparison)
        .order_by(ModelComparison.created_at.desc())
        .first()
    )

    accuracy = (
        latest_model.xgboost_accuracy
        if latest_model
        else 0
    )

    recent_predictions = (
        db.query(AttritionPrediction)
        .order_by(AttritionPrediction.created_at.desc())
        .limit(5)
        .all()
    )

    return {
        "total_predictions": total_predictions,
        "high_risk": high_risk,
        "model_accuracy": accuracy,
        "recent_predictions": recent_predictions,
    }