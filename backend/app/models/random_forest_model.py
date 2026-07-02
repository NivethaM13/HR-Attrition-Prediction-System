from sqlalchemy import Column, Integer, Float, String, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class RandomForestLog(Base):
    __tablename__ = "random_forest_logs"

    id = Column(Integer, primary_key=True, index=True)

    dataset_name = Column(String(255), nullable=False)

    accuracy = Column(Float, default=0)

    precision = Column(Float, default=0)

    recall = Column(Float, default=0)

    f1_score = Column(Float, default=0)

    roc_auc = Column(Float, default=0)

    feature_importance = Column(String(500), nullable=True)

    status = Column(String(50), default="Completed")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )