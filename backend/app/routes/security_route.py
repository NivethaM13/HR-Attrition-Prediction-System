from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.audit_log_schema import (
    AuditLogResponse,
)

from app.services.audit_log_service import (
    create_audit_log,
    get_audit_logs,
    get_security_summary,
)

router = APIRouter(
    prefix="/security",
    tags=["Security"],
)


@router.post(
    "/audit-log",
    response_model=AuditLogResponse,
)
def create_log(
    username: str,
    action: str,
    module: str,
    ip_address: str,
    db: Session = Depends(get_db),
):

    return create_audit_log(
        db,
        username,
        action,
        module,
        ip_address,
    )


@router.get(
    "/audit-logs",
    response_model=list[AuditLogResponse],
)
def audit_logs(
    db: Session = Depends(get_db),
):

    return get_audit_logs(db)


@router.get("/summary")
def summary():

    return get_security_summary()