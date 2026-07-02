from datetime import datetime
from pydantic import BaseModel


class AttritionPredictionBase(BaseModel):
    employee_id: str
    employee_name: str
    prediction: str
    probability: float
    risk_level: str


class AttritionPredictionCreate(AttritionPredictionBase):
    pass


class AttritionPredictionResponse(AttritionPredictionBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True