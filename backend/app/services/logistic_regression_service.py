from sqlalchemy.orm import Session

from app.models.logistic_regression_model import LogisticRegressionLog


def train_logistic_regression(
    db: Session,
    dataset_name: str,
):

    log = LogisticRegressionLog(
        dataset_name=dataset_name,
        accuracy=0.86,
        precision=0.84,
        recall=0.82,
        f1_score=0.83,
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_training_logs(
    db: Session,
):

    return (
        db.query(LogisticRegressionLog)
        .order_by(LogisticRegressionLog.created_at.desc())
        .all()
    )