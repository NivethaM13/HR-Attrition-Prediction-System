from datetime import datetime
from pydantic import BaseModel


class RiskScoreBase(BaseModel):
    employee_id: str
    employee_name: str
    risk_score: float
    risk_category: str


class RiskScoreCreate(RiskScoreBase):
    pass


class RiskScoreResponse(RiskScoreBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True