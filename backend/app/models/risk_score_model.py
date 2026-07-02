from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class RiskScore(Base):
    __tablename__ = "risk_score_logs"

    id = Column(Integer, primary_key=True, index=True)

    employee_id = Column(String(50), nullable=False)

    employee_name = Column(String(150), nullable=False)

    risk_score = Column(Float, default=0)

    risk_category = Column(String(20), nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )