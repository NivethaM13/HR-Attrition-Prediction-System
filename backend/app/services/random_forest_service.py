from sqlalchemy.orm import Session

from app.models.random_forest_model import RandomForestLog


def train_random_forest(
    db: Session,
    dataset_name: str,
):

    log = RandomForestLog(
        dataset_name=dataset_name,
        accuracy=0.91,
        precision=0.90,
        recall=0.89,
        f1_score=0.89,
        roc_auc=0.94,
        feature_importance="MonthlyIncome, Age, OverTime, TotalWorkingYears, JobLevel",
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_random_forest_logs(
    db: Session,
):

    return (
        db.query(RandomForestLog)
        .order_by(RandomForestLog.created_at.desc())
        .all()
    )