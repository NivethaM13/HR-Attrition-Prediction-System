from pydantic import BaseModel
from datetime import datetime


class EmployeeUploadResponse(BaseModel):
    id: int
    file_name: str
    file_type: str
    uploaded_by: str
    total_records: int
    success_records: int
    failed_records: int
    status: str
    uploaded_at: datetime

    class Config:
        from_attributes = True