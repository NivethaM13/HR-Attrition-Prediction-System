from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class DataRefreshBase(BaseModel):
    refresh_type: str
    remarks: Optional[str] = None


class DataRefreshCreate(DataRefreshBase):
    pass


class DataRefreshResponse(DataRefreshBase):
    id: int
    status: str
    records_processed: int
    refreshed_at: datetime

    class Config:
        from_attributes = True