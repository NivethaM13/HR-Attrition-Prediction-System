from datetime import datetime
from pydantic import BaseModel


class ReportBase(BaseModel):
    report_name: str
    report_type: str
    generated_by: str
    file_format: str


class ReportCreate(ReportBase):
    pass


class ReportResponse(ReportBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True