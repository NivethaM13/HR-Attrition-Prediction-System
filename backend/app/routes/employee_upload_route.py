from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
import pandas as pd
import os

from fastapi.responses import FileResponse

from app.database.database import get_db
from app.models.employee_upload_model import EmployeeUpload
from app.schemas.employee_upload_schema import EmployeeUploadResponse

from app.services.employee_upload_service import get_upload_history
from app.services.import_log_service import create_import_log


router = APIRouter(
    prefix="/employee-upload",
    tags=["Employee Upload"],
)


@router.get(
    "/history",
    response_model=list[EmployeeUploadResponse],
)
def upload_history(
    db: Session = Depends(get_db),
):
    return get_upload_history(db)


@router.post("/upload")
async def upload_employee_file(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):

    try:

        filename = file.filename

        if not (
            filename.endswith(".csv")
            or filename.endswith(".xlsx")
        ):
            raise HTTPException(
                status_code=400,
                detail="Only CSV and Excel files are allowed.",
            )

        if filename.endswith(".csv"):
            dataframe = pd.read_csv(file.file)
        else:
            dataframe = pd.read_excel(file.file)

        total = len(dataframe)

        upload = EmployeeUpload(
            file_name=filename,
            file_type=filename.split(".")[-1],
            uploaded_by="Admin",
            total_records=total,
            success_records=total,
            failed_records=0,
            status="Completed",
        )

        db.add(upload)
        db.commit()
        db.refresh(upload)

        # Create Import Log
        create_import_log(
            db=db,
            file_name=filename,
            total_records=total,
            success_records=total,
            failed_records=0,
            status="Success",
            error_message="",
        )

        return {
            "message": "File uploaded successfully",
            "records": total,
        }

    except Exception as e:

        create_import_log(
            db=db,
            file_name=file.filename if file else "Unknown",
            total_records=0,
            success_records=0,
            failed_records=0,
            status="Failed",
            error_message=str(e),
        )

        raise HTTPException(
            status_code=500,
            detail=str(e),
        )


@router.get("/template")
def download_template():

    template_path = "templates/employee_template.csv"

    if not os.path.exists(template_path):
        raise HTTPException(
            status_code=404,
            detail="Template not found",
        )

    return FileResponse(
        path=template_path,
        filename="employee_template.csv",
        media_type="text/csv",
    )