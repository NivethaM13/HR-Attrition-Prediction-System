from sqlalchemy.orm import Session
from app.models.data_refresh_model import DataRefresh


def manual_refresh(db: Session):

    refresh = DataRefresh(
        refresh_type="Manual Refresh",
        status="Success",
        records_processed=150,
        remarks="Manual refresh completed"
    )

    db.add(refresh)
    db.commit()
    db.refresh(refresh)

    return refresh


def incremental_refresh(db: Session):

    refresh = DataRefresh(
        refresh_type="Incremental Refresh",
        status="Success",
        records_processed=35,
        remarks="Incremental refresh completed"
    )

    db.add(refresh)
    db.commit()
    db.refresh(refresh)

    return refresh


def full_refresh(db: Session):

    refresh = DataRefresh(
        refresh_type="Full Refresh",
        status="Success",
        records_processed=1470,
        remarks="Full refresh completed"
    )

    db.add(refresh)
    db.commit()
    db.refresh(refresh)

    return refresh


def get_refresh_logs(db: Session):

    return (
        db.query(DataRefresh)
        .order_by(DataRefresh.refreshed_at.desc())
        .all()
    )