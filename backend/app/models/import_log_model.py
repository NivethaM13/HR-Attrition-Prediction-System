from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class ImportLog(Base):
    __tablename__ = "import_logs"

    id = Column(Integer, primary_key=True, index=True)

    file_name = Column(String(255), nullable=False)

    total_records = Column(Integer, default=0)

    success_records = Column(Integer, default=0)

    failed_records = Column(Integer, default=0)

    status = Column(String(50), default="Success")

    error_message = Column(String(500), nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )