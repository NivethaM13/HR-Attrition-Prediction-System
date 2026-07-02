from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class OutlierDetection(Base):
    __tablename__ = "outlier_detection_logs"

    id = Column(Integer, primary_key=True, index=True)

    file_name = Column(String(255), nullable=False)

    detection_method = Column(String(100), nullable=False)

    outliers_found = Column(Integer, default=0)

    records_processed = Column(Integer, default=0)

    status = Column(String(50), default="Completed")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )