from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.notification_schema import (
    NotificationResponse,
)

from app.services.notification_service import (
    create_notification,
    get_notifications,
    mark_as_read,
)

router = APIRouter(
    prefix="/notifications",
    tags=["Notifications"],
)


@router.post(
    "/create",
    response_model=NotificationResponse,
)
def create(
    title: str,
    message: str,
    alert_type: str,
    db: Session = Depends(get_db),
):

    return create_notification(
        db,
        title,
        message,
        alert_type,
    )


@router.get(
    "/",
    response_model=list[NotificationResponse],
)
def list_notifications(
    db: Session = Depends(get_db),
):

    return get_notifications(db)


@router.put(
    "/read/{notification_id}",
    response_model=NotificationResponse,
)
def read_notification(
    notification_id: int,
    db: Session = Depends(get_db),
):

    return mark_as_read(
        db,
        notification_id,
    )