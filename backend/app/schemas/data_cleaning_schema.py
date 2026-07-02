from pydantic import BaseModel
from datetime import datetime


class DataCleaningBase(BaseModel):
    file_name: str
    total_records: int
    duplicates_removed: int
    missing_values_fixed: int
    cleaned_records: int
    status: str


class DataCleaningCreate(DataCleaningBase):
    pass


class DataCleaningResponse(DataCleaningBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True