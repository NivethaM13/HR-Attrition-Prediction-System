from sqlalchemy.orm import Session

from app.models.pipeline_monitor_model import PipelineMonitor


def run_pipeline(
    db: Session,
    pipeline_name: str,
):

    log = PipelineMonitor(
        pipeline_name=pipeline_name,
        records_processed=1470,
        execution_time=2.35,
        status="Completed",
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_pipeline_logs(
    db: Session,
):

    return (
        db.query(PipelineMonitor)
        .order_by(
            PipelineMonitor.created_at.desc()
        )
        .all()
    )