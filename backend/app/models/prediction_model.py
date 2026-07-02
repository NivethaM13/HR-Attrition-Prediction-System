from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    DateTime,
)
from sqlalchemy.sql import func

from app.database.database import Base


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    employee_id = Column(
        String(50),
        nullable=False,
    )

    employee_name = Column(
        String(150),
        nullable=False,
    )

    department = Column(
        String(100),
        nullable=False,
    )

    attrition_prediction = Column(
        String(20),
        nullable=False,
    )

    risk_score = Column(
        Float,
        nullable=False,
    )

    confidence = Column(
        Float,
        nullable=False,
    )

    predicted_at = Column(
        DateTime,
        server_default=func.now(),
    )