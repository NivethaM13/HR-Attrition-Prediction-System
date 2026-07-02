from pathlib import Path

import joblib
import pandas as pd

from sqlalchemy.orm import Session

from app.models.prediction_model import Prediction


# ==========================
# Load AI Pipeline
# ==========================

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent.parent

pipeline = joblib.load(
    PROJECT_ROOT / "ml" / "attrition_pipeline.pkl"
)


# ==========================
# Predict Employee
# ==========================

def predict_employee(db: Session, data):

    employee = {
        "Age": data.age,
        "BusinessTravel": data.business_travel,
        "DailyRate": data.daily_rate,
        "Department": data.department,
        "DistanceFromHome": data.distance_from_home,
        "Education": data.education,
        "EducationField": data.education_field,
        "EmployeeCount": 1,
        "EmployeeNumber": 1,
        "EnvironmentSatisfaction": 3,
        "Gender": data.gender,
        "HourlyRate": data.hourly_rate,
        "JobInvolvement": data.job_involvement,
        "JobLevel": data.job_level,
        "JobRole": data.job_role,
        "JobSatisfaction": data.job_satisfaction,
        "MaritalStatus": data.marital_status,
        "MonthlyIncome": data.monthly_income,
        "MonthlyRate": data.monthly_rate,
        "NumCompaniesWorked": data.num_companies_worked,
        "Over18": "Y",
        "OverTime": data.overtime,
        "PercentSalaryHike": data.percent_salary_hike,
        "PerformanceRating": data.performance_rating,
        "RelationshipSatisfaction": data.relationship_satisfaction,
        "StandardHours": 80,
        "StockOptionLevel": data.stock_option_level,
        "TotalWorkingYears": data.total_working_years,
        "TrainingTimesLastYear": data.training_times_last_year,
        "WorkLifeBalance": data.work_life_balance,
        "YearsAtCompany": data.years_at_company,
        "YearsInCurrentRole": data.years_in_current_role,
        "YearsSinceLastPromotion": data.years_since_last_promotion,
        "YearsWithCurrManager": data.years_with_curr_manager,
    }

    df = pd.DataFrame([employee])


        # ==========================
    # AI Prediction
    # ==========================

    prediction = pipeline.predict(df)[0]

    probability = pipeline.predict_proba(df)[0]

    confidence = round(
        float(max(probability)),
        2,
    )

    risk_score = round(
        float(probability[1]),
        2,
    )

    prediction_text = (
        "Yes"
        if prediction == "Yes"
        else "No"
    )

    # ==========================
    # Save Prediction
    # ==========================

    result = Prediction(
        employee_id=data.employee_id,
        employee_name=data.employee_name,
        department=data.department,
        attrition_prediction=prediction_text,
        risk_score=risk_score,
        confidence=confidence,
    )

    db.add(result)
    db.commit()
    db.refresh(result)

    return result


# ==========================
# Prediction History
# ==========================

def get_predictions(db: Session):

    return (
        db.query(Prediction)
        .order_by(
            Prediction.predicted_at.desc()
        )
        .all()
    )