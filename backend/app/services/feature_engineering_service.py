from sqlalchemy.orm import Session

from app.models.feature_engineering_model import FeatureEngineering


def generate_features(
    db: Session,
    file_name: str,
):
    features_created = 4
    records_processed = 1470

    log = FeatureEngineering(
        file_name=file_name,
        features_created=features_created,
        records_processed=records_processed,
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_feature_logs(db: Session):
    return (
        db.query(FeatureEngineering)
        .order_by(
            FeatureEngineering.created_at.desc()
        )
        .all()
    )