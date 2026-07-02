from sqlalchemy.orm import Session

from app.models.model_comparison_model import (
    ModelComparison,
)


def compare_models(db: Session):

    logistic = 0.84
    random_forest = 0.88
    xgboost = 0.91

    scores = {
        "Logistic Regression": logistic,
        "Random Forest": random_forest,
        "XGBoost": xgboost,
    }

    best_model = max(scores, key=scores.get)

    log = ModelComparison(
        logistic_accuracy=logistic,
        random_forest_accuracy=random_forest,
        xgboost_accuracy=xgboost,
        best_model=best_model,
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_model_logs(db: Session):

    return (
        db.query(ModelComparison)
        .order_by(ModelComparison.created_at.desc())
        .all()
    )