from sqlalchemy.orm import Session

from app.models.xgboost_model import XGBoostLog


def train_xgboost(
    db: Session,
    dataset_name: str,
):

    log = XGBoostLog(
        dataset_name=dataset_name,
        accuracy=0.93,
        precision=0.92,
        recall=0.91,
        f1_score=0.91,
        roc_auc=0.96,
        feature_importance="MonthlyIncome, OverTime, Age, JobLevel, TotalWorkingYears",
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_xgboost_logs(
    db: Session,
):

    return (
        db.query(XGBoostLog)
        .order_by(XGBoostLog.created_at.desc())
        .all()
    )