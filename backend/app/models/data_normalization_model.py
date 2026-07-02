from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class DataNormalization(Base):
    __tablename__ = "data_normalization_logs"

    id = Column(Integer, primary_key=True, index=True)

    file_name = Column(String(255), nullable=False)

    normalization_method = Column(String(100), nullable=False)

    records_processed = Column(Integer, default=0)

    status = Column(String(50), default="Completed")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )