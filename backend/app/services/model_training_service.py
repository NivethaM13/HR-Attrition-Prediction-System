from sqlalchemy.orm import Session

from app.models.model_training_model import ModelTraining


def train_model(
    db: Session,
    dataset_name: str,
    algorithm: str,
):

    feature_count = 34
    accuracy = 0.88

    log = ModelTraining(
        dataset_name=dataset_name,
        feature_count=feature_count,
        algorithm=algorithm,
        accuracy=accuracy,
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_training_logs(db: Session):

    return (
        db.query(ModelTraining)
        .order_by(ModelTraining.created_at.desc())
        .all()
    )