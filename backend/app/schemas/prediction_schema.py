from pydantic import BaseModel
from datetime import datetime


class PredictionCreate(BaseModel):
    employee_id: str
    employee_name: str

    age: int
    business_travel: str
    daily_rate: int
    department: str
    distance_from_home: int
    education: int
    education_field: str
    gender: str
    hourly_rate: int
    job_involvement: int
    job_level: int
    job_role: str
    job_satisfaction: int
    marital_status: str
    monthly_income: int
    monthly_rate: int
    num_companies_worked: int
    overtime: str
    percent_salary_hike: int
    performance_rating: int
    relationship_satisfaction: int
    stock_option_level: int
    total_working_years: int
    training_times_last_year: int
    work_life_balance: int
    years_at_company: int
    years_in_current_role: int
    years_since_last_promotion: int
    years_with_curr_manager: int


    

class PredictionResponse(BaseModel):
    id: int
    employee_id: str
    employee_name: str
    department: str
    attrition_prediction: str
    risk_score: float
    confidence: float
    predicted_at: datetime

    class Config:
        from_attributes = True