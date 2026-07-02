from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class PipelineMonitor(Base):
    __tablename__ = "pipeline_monitor_logs"

    id = Column(Integer, primary_key=True, index=True)

    pipeline_name = Column(String(150), nullable=False)

    records_processed = Column(Integer, default=0)

    execution_time = Column(Float, default=0)

    status = Column(String(50), default="Completed")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )