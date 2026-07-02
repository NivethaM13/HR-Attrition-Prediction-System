from fastapi import APIRouter

from app.services.attrition_trends_service import (
    get_attrition_trends,
)

router = APIRouter(
    prefix="/attrition-trends",
    tags=["Attrition Trends"],
)


@router.get("/")
def trends():

    return get_attrition_trends()