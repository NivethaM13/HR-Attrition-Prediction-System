from datetime import datetime
from pydantic import BaseModel


class ModelComparisonBase(BaseModel):
    logistic_accuracy: float
    random_forest_accuracy: float
    xgboost_accuracy: float
    best_model: str


class ModelComparisonCreate(ModelComparisonBase):
    pass


class ModelComparisonResponse(ModelComparisonBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True