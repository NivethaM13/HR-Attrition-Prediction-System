from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class DataCleaning(Base):
    __tablename__ = "data_cleaning_logs"

    id = Column(Integer, primary_key=True, index=True)

    file_name = Column(String(255), nullable=False)

    total_records = Column(Integer, default=0)

    duplicates_removed = Column(Integer, default=0)

    missing_values_fixed = Column(Integer, default=0)

    cleaned_records = Column(Integer, default=0)

    status = Column(String(50), default="Completed")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )