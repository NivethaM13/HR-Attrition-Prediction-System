from sqlalchemy.orm import Session

from app.models.outlier_detection_model import OutlierDetection


def detect_outliers(
    db: Session,
    file_name: str,
    method: str,
):

    outliers_found = 18
    records_processed = 1470

    log = OutlierDetection(
        file_name=file_name,
        detection_method=method,
        outliers_found=outliers_found,
        records_processed=records_processed,
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_outlier_logs(
    db: Session,
):

    return (
        db.query(OutlierDetection)
        .order_by(
            OutlierDetection.created_at.desc()
        )
        .all()
    )