from datetime import datetime
from pydantic import BaseModel


class RetentionRecommendationBase(BaseModel):
    employee_id: str
    employee_name: str
    risk_category: str
    recommendation: str


class RetentionRecommendationCreate(
    RetentionRecommendationBase
):
    pass


class RetentionRecommendationResponse(
    RetentionRecommendationBase
):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True