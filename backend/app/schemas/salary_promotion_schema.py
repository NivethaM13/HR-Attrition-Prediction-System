from datetime import datetime
from pydantic import BaseModel


class SalaryPromotionBase(BaseModel):
    employee_id: str
    employee_name: str
    current_salary: int
    suggested_salary: int
    promotion: str
    retention_insight: str


class SalaryPromotionCreate(SalaryPromotionBase):
    pass


class SalaryPromotionResponse(SalaryPromotionBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True