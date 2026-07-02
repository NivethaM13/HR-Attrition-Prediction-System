from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class EmployeeUpload(Base):
    __tablename__ = "employee_uploads"

    id = Column(Integer, primary_key=True, index=True)

    file_name = Column(String(255), nullable=False)

    file_type = Column(String(20), nullable=False)

    uploaded_by = Column(String(100), nullable=False)

    total_records = Column(Integer, default=0)

    success_records = Column(Integer, default=0)

    failed_records = Column(Integer, default=0)

    status = Column(String(30), default="Processing")

    uploaded_at = Column(
        DateTime,
        server_default=func.now()
    )