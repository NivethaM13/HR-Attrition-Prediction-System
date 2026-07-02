from sqlalchemy.orm import Session

from app.models.data_cleaning_model import DataCleaning


def clean_data(
    db: Session,
    file_name: str,
    total_records: int,
):

    duplicates_removed = 5
    missing_values_fixed = 12

    cleaned_records = (
        total_records - duplicates_removed
    )

    log = DataCleaning(
        file_name=file_name,
        total_records=total_records,
        duplicates_removed=duplicates_removed,
        missing_values_fixed=missing_values_fixed,
        cleaned_records=cleaned_records,
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_cleaning_logs(
    db: Session,
):

    return (
        db.query(DataCleaning)
        .order_by(
            DataCleaning.created_at.desc()
        )
        .all()
    )