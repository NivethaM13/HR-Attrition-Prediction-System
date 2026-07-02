from sqlalchemy.orm import Session
from app.models.hrms_integration_model import HRMSIntegration


def get_integrations(db: Session):
    return (
        db.query(HRMSIntegration)
        .order_by(HRMSIntegration.created_at.desc())
        .all()
    )


def create_integration(db: Session, data):
    integration = HRMSIntegration(
        system_name=data.system_name,
        api_url=data.api_url,
        api_key=data.api_key,
        sync_status="Disconnected",
    )

    db.add(integration)
    db.commit()
    db.refresh(integration)

    return integration


def test_connection(db: Session, integration_id: int):

    integration = (
        db.query(HRMSIntegration)
        .filter(HRMSIntegration.id == integration_id)
        .first()
    )

    if integration is None:
        return None

    integration.sync_status = "Connected"

    db.commit()
    db.refresh(integration)

    return integration


    from datetime import datetime


def sync_hrms(db: Session, integration_id: int):

    integration = (
        db.query(HRMSIntegration)
        .filter(HRMSIntegration.id == integration_id)
        .first()
    )

    if integration is None:
        return None

    integration.sync_status = "Synchronized"
    integration.last_sync = datetime.utcnow()

    db.commit()
    db.refresh(integration)

    return integration

def delete_integration(db: Session, integration_id: int):

    integration = (
        db.query(HRMSIntegration)
        .filter(HRMSIntegration.id == integration_id)
        .first()
    )

    if integration is None:
        return False

    db.delete(integration)
    db.commit()

    return True



def update_integration(
    db: Session,
    integration_id: int,
    data,
):

    integration = (
        db.query(HRMSIntegration)
        .filter(HRMSIntegration.id == integration_id)
        .first()
    )

    if integration is None:
        return None

    integration.system_name = data.system_name
    integration.api_url = data.api_url
    integration.api_key = data.api_key

    db.commit()
    db.refresh(integration)

    return integration