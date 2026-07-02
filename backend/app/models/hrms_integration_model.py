from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class HRMSIntegration(Base):
    __tablename__ = "hrms_integrations"

    id = Column(Integer, primary_key=True, index=True)

    system_name = Column(String(100), nullable=False)

    api_url = Column(String(255), nullable=False)

    api_key = Column(String(255), nullable=False)

    sync_status = Column(String(50), default="Disconnected")

    last_sync = Column(DateTime, nullable=True)

    created_at = Column(
        DateTime,
        server_default=func.now()
    )