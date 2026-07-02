from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.pipeline_monitor_schema import (
    PipelineMonitorResponse,
)

from app.services.pipeline_monitor_service import (
    run_pipeline,
    get_pipeline_logs,
)

router = APIRouter(
    prefix="/pipeline-monitor",
    tags=["Pipeline Monitor"],
)


@router.post(
    "/run",
    response_model=PipelineMonitorResponse,
)
def run(
    pipeline_name: str,
    db: Session = Depends(get_db),
):

    return run_pipeline(
        db,
        pipeline_name,
    )


@router.get(
    "/logs",
    response_model=list[PipelineMonitorResponse],
)
def logs(
    db: Session = Depends(get_db),
):

    return get_pipeline_logs(db)