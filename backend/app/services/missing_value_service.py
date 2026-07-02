from sqlalchemy.orm import Session

from app.models.missing_value_model import MissingValue


def handle_missing_values(
    db: Session,
    file_name: str,
    method: str,
):

    total_missing = 25
    fixed_values = 25

    log = MissingValue(
        file_name=file_name,
        total_missing=total_missing,
        handling_method=method,
        fixed_values=fixed_values,
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_missing_value_logs(
    db: Session,
):

    return (
        db.query(MissingValue)
        .order_by(
            MissingValue.created_at.desc()
        )
        .all()
    )