from datetime import datetime
from pydantic import BaseModel


class OutlierDetectionBase(BaseModel):
    file_name: str
    detection_method: str
    outliers_found: int
    records_processed: int
    status: str


class OutlierDetectionCreate(OutlierDetectionBase):
    pass


class OutlierDetectionResponse(OutlierDetectionBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True