from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class MissingValue(Base):
    __tablename__ = "missing_value_logs"

    id = Column(Integer, primary_key=True, index=True)

    file_name = Column(String(255), nullable=False)

    total_missing = Column(Integer, default=0)

    handling_method = Column(String(100), nullable=False)

    fixed_values = Column(Integer, default=0)

    status = Column(String(50), default="Completed")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )