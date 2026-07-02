from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class RetentionRecommendation(Base):
    __tablename__ = "retention_recommendations"

    id = Column(Integer, primary_key=True, index=True)

    employee_id = Column(String(50), nullable=False)

    employee_name = Column(String(150), nullable=False)

    risk_category = Column(String(20), nullable=False)

    recommendation = Column(Text, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )