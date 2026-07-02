from sqlalchemy.orm import Session

from app.models.data_normalization_model import DataNormalization


def normalize_data(
    db: Session,
    file_name: str,
    method: str,
):
    log = DataNormalization(
        file_name=file_name,
        normalization_method=method,
        records_processed=1470,
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_normalization_logs(db: Session):
    return (
        db.query(DataNormalization)
        .order_by(DataNormalization.created_at.desc())
        .all()
    )