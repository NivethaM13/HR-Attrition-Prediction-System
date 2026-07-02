from sqlalchemy.orm import Session

from app.models.import_log_model import ImportLog


def create_import_log(
    db: Session,
    file_name: str,
    total_records: int,
    success_records: int,
    failed_records: int,
    status: str,
    error_message: str = "",
):

    log = ImportLog(
        file_name=file_name,
        total_records=total_records,
        success_records=success_records,
        failed_records=failed_records,
        status=status,
        error_message=error_message,
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_import_logs(db: Session):

    return (
        db.query(ImportLog)
        .order_by(ImportLog.created_at.desc())
        .all()
    )


def retry_import(db: Session, log_id: int):

    log = (
        db.query(ImportLog)
        .filter(ImportLog.id == log_id)
        .first()
    )

    if not log:
        return None

    log.status = "Retried"
    log.error_message = ""

    db.commit()
    db.refresh(log)

    return log