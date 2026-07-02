

from pydantic import BaseModel
from typing import Optional
from datetime import datetime


# ==========================
# Session Response Schema
# ==========================
class SessionResponse(BaseModel):
    id: int
    user_id: int
    session_token: str
    login_time: datetime
    logout_time: Optional[datetime] = None
    device_info: Optional[str] = None
    ip_address: Optional[str] = None
    status: str

    class Config:
        from_attributes = True


# ==========================
# Session Create Schema
# ==========================
class SessionCreate(BaseModel):
    user_id: int
    session_token: str
    device_info: Optional[str] = None
    ip_address: Optional[str] = None