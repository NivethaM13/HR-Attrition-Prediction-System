from sqlalchemy.orm import Session

from app.models.audit_log_model import AuditLog


def create_audit_log(
    db: Session,
    username: str,
    action: str,
    module: str,
    ip_address: str,
):

    log = AuditLog(
        username=username,
        action=action,
        module=module,
        ip_address=ip_address,
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_audit_logs(db: Session):

    return (
        db.query(AuditLog)
        .order_by(AuditLog.created_at.desc())
        .all()
    )


def get_security_summary():

    return {
        "total_logs": 124,
        "active_users": 18,
        "failed_logins": 3,
        "security_status": "Secure",
    }