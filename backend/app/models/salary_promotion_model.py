from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class SalaryPromotionRecommendation(Base):
    __tablename__ = "salary_promotion_recommendations"

    id = Column(Integer, primary_key=True, index=True)

    employee_id = Column(String(50), nullable=False)

    employee_name = Column(String(150), nullable=False)

    current_salary = Column(Integer, nullable=False)

    suggested_salary = Column(Integer, nullable=False)

    promotion = Column(String(20), nullable=False)

    retention_insight = Column(Text, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )