from pydantic import BaseModel
from datetime import datetime


class ImportLogBase(BaseModel):
    file_name: str
    total_records: int
    success_records: int
    failed_records: int
    status: str
    error_message: str | None = None


class ImportLogCreate(ImportLogBase):
    pass


class ImportLogResponse(ImportLogBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True