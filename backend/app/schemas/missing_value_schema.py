from pydantic import BaseModel
from datetime import datetime


class MissingValueBase(BaseModel):
    file_name: str
    total_missing: int
    handling_method: str
    fixed_values: int
    status: str


class MissingValueCreate(MissingValueBase):
    pass


class MissingValueResponse(MissingValueBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True