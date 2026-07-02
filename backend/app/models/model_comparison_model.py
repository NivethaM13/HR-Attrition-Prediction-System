from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class ModelComparison(Base):
    __tablename__ = "model_comparison_logs"

    id = Column(Integer, primary_key=True, index=True)

    logistic_accuracy = Column(Float, default=0)

    random_forest_accuracy = Column(Float, default=0)

    xgboost_accuracy = Column(Float, default=0)

    best_model = Column(String(100), nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )