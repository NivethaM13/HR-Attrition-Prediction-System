from datetime import datetime
from pydantic import BaseModel


class PipelineMonitorBase(BaseModel):
    pipeline_name: str
    records_processed: int
    execution_time: float
    status: str


class PipelineMonitorCreate(PipelineMonitorBase):
    pass


class PipelineMonitorResponse(PipelineMonitorBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True