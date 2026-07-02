from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class ModelTraining(Base):
    __tablename__ = "model_training_logs"

    id = Column(Integer, primary_key=True, index=True)

    dataset_name = Column(String(255), nullable=False)

    feature_count = Column(Integer, default=0)

    algorithm = Column(String(100), nullable=False)

    accuracy = Column(Float, default=0)

    status = Column(String(50), default="Completed")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )