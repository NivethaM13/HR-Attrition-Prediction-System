from datetime import datetime
from pydantic import BaseModel


class RandomForestBase(BaseModel):
    dataset_name: str
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    roc_auc: float
    feature_importance: str
    status: str


class RandomForestCreate(RandomForestBase):
    pass


class RandomForestResponse(RandomForestBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True