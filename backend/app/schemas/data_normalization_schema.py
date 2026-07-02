from datetime import datetime
from pydantic import BaseModel


class DataNormalizationBase(BaseModel):
    file_name: str
    normalization_method: str
    records_processed: int
    status: str


class DataNormalizationCreate(DataNormalizationBase):
    pass


class DataNormalizationResponse(DataNormalizationBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True