from datetime import datetime
from pydantic import BaseModel


class ModelTrainingBase(BaseModel):
    dataset_name: str
    feature_count: int
    algorithm: str
    accuracy: float
    status: str


class ModelTrainingCreate(ModelTrainingBase):
    pass


class ModelTrainingResponse(ModelTrainingBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True