from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class DataRefresh(Base):
    __tablename__ = "data_refresh_logs"

    id = Column(Integer, primary_key=True, index=True)

    refresh_type = Column(
        String(50),
        nullable=False
    )

    status = Column(
        String(50),
        default="Success"
    )

    records_processed = Column(
        Integer,
        default=0
    )

    remarks = Column(
        String(255),
        nullable=True
    )

    refreshed_at = Column(
        DateTime,
        server_default=func.now()
    )