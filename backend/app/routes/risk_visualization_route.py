from fastapi import APIRouter

from app.services.risk_visualization_service import (
    get_risk_visualization,
)

router = APIRouter(
    prefix="/risk-visualization",
    tags=["Risk Visualization"],
)


@router.get("/")
def dashboard():

    return get_risk_visualization()