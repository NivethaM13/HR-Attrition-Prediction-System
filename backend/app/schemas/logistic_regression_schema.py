from datetime import datetime
from pydantic import BaseModel


class LogisticRegressionBase(BaseModel):
    dataset_name: str
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    status: str


class LogisticRegressionCreate(LogisticRegressionBase):
    pass


class LogisticRegressionResponse(LogisticRegressionBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True