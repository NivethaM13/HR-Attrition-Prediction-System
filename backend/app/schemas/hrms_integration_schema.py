from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class HRMSIntegrationBase(BaseModel):
    system_name: str
    api_url: str
    api_key: str


class HRMSIntegrationCreate(HRMSIntegrationBase):
    pass


class HRMSIntegrationResponse(HRMSIntegrationBase):
    id: int
    sync_status: str
    last_sync: Optional[datetime] = None
    created_at: datetime

    class Config:
        from_attributes = True