from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.hrms_integration_route import router as hrms_router

# Import all models before routes
from app.models import *
from app.database.database import Base, engine

from app.routes.role_route import router as role_router
from app.routes.data_refresh_route import router as data_refresh_router
from app.routes.import_log_route import router as import_log_router
from app.routes.data_cleaning_route import router as data_cleaning_router

from app.routes.attrition_prediction_route import (
    router as attrition_prediction_router,
)

from app.routes.risk_score_route import (
    router as risk_score_router,
)


from app.routes.auth_route import router as auth_router
from app.routes.session_route import router as session_router
from app.routes.employee_upload_route import router as employee_upload_router
from app.routes.prediction_route import router as prediction_router
from app.routes.missing_value_route import router as missing_value_router
from app.routes.data_normalization_route import router as data_normalization_router
from app.routes.feature_engineering_route import router as feature_engineering_router
from app.routes.pipeline_monitor_route import (
    router as pipeline_monitor_router,
)

from app.routes.model_training_route import (
    router as model_training_router,
)

from app.routes.random_forest_route import (
    router as random_forest_router,
)

from app.routes.xgboost_route import (
    router as xgboost_router,
)

from app.routes.security_route import (
    router as security_router,
)

from app.routes.model_comparison_route import (
    router as model_comparison_router,
)


from app.routes.risk_visualization_route import (
    router as risk_visualization_router,
)

from app.routes.dashboard_route import router as dashboard_router

from app.routes.logistic_regression_route import (
    router as logistic_regression_router,
)

from app.routes.retention_recommendation_route import (
    router as retention_recommendation_router,
)

from app.routes.salary_promotion_route import (
    router as salary_promotion_router,
)
from app.routes.notification_route import (
    router as notification_router,
)

from app.routes.report_route import (
    router as report_router,
)


from app.routes.attrition_trends_route import (
    router as attrition_trends_router,
)

from app.routes.heatmap_route import (
    router as heatmap_router,
)

from app.routes.outlier_detection_route import (
    router as outlier_detection_router,
)



app = FastAPI(
    title="HR Attrition Prediction System API",
    version="1.0.0"
)
# Create database tables
Base.metadata.create_all(bind=engine)
# ==========================
# CORS Configuration
# ==========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# Routers
# ==========================
app.include_router(auth_router)
app.include_router(session_router)
app.include_router(role_router)
app.include_router(employee_upload_router)
app.include_router(hrms_router)
app.include_router(prediction_router)
app.include_router(data_refresh_router)
app.include_router(data_cleaning_router)
app.include_router(missing_value_router)
app.include_router(import_log_router)
app.include_router(data_normalization_router)
app.include_router(outlier_detection_router)
app.include_router(feature_engineering_router)
app.include_router(model_training_router)
app.include_router(model_comparison_router)
app.include_router(risk_score_router)
app.include_router(attrition_prediction_router)
app.include_router(xgboost_router)
app.include_router(report_router)

app.include_router(security_router)
app.include_router(salary_promotion_router)
app.include_router(notification_router)
app.include_router(random_forest_router)
app.include_router(dashboard_router)
app.include_router(risk_visualization_router)
app.include_router(heatmap_router)

app.include_router(retention_recommendation_router)

app.include_router(attrition_trends_router)
app.include_router(logistic_regression_router)
app.include_router(pipeline_monitor_router)



# ==========================
# Root
# ==========================
@app.get("/")
def root():
    return {
        "message": "HR Attrition Prediction System API is Running Successfully"
    }