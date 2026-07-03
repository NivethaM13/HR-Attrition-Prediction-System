from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.report_schema import (
    ReportResponse,
)

from app.services.report_service import (
    create_report,
    get_reports,
    export_csv,
    export_excel,
    export_pdf,
)

router = APIRouter(
    prefix="/reports",
    tags=["Reports"],
)


@router.post(
    "/create",
    response_model=ReportResponse,
)
def create(
    report_name: str,
    report_type: str,
    generated_by: str,
    file_format: str,
    db: Session = Depends(get_db),
):

    return create_report(
        db,
        report_name,
        report_type,
        generated_by,
        file_format,
    )


@router.get(
    "/history",
    response_model=list[ReportResponse],
)
def history(
    db: Session = Depends(get_db),
):

    return get_reports(db)


@router.get("/export/csv")
def csv_export():

    return FileResponse(export_csv())


@router.get("/export/excel")
def excel_export():

    return FileResponse(export_excel())


@router.get("/export/pdf")
def pdf_export():

    return FileResponse(export_pdf())