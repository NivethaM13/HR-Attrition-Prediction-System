from sqlalchemy.orm import Session
from app.models.employee_upload_model import EmployeeUpload

from app.services.import_log_service import create_import_log


def get_upload_history(db: Session):
    return (
        db.query(EmployeeUpload)
        .order_by(EmployeeUpload.uploaded_at.desc())
        .all()
    )