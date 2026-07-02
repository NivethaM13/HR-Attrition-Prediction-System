from datetime import datetime
from pydantic import BaseModel


class FeatureEngineeringBase(BaseModel):
    file_name: str
    features_created: int
    records_processed: int
    status: str


class FeatureEngineeringCreate(FeatureEngineeringBase):
    pass


class FeatureEngineeringResponse(FeatureEngineeringBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True