import os
import pandas as pd

from sqlalchemy.orm import Session

from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import getSampleStyleSheet

from app.models.report_model import Report


REPORT_FOLDER = "reports"

os.makedirs(REPORT_FOLDER, exist_ok=True)


def create_report(
    db: Session,
    report_name: str,
    report_type: str,
    generated_by: str,
    file_format: str,
):

    report = Report(
        report_name=report_name,
        report_type=report_type,
        generated_by=generated_by,
        file_format=file_format,
    )

    db.add(report)
    db.commit()
    db.refresh(report)

    return report


def get_reports(db: Session):

    return (
        db.query(Report)
        .order_by(Report.created_at.desc())
        .all()
    )


def export_csv():

    data = [
        {"Employee": "EMP001", "Risk": "High"},
        {"Employee": "EMP002", "Risk": "Medium"},
        {"Employee": "EMP003", "Risk": "Low"},
    ]

    path = os.path.join(
        REPORT_FOLDER,
        "employee_report.csv",
    )

    pd.DataFrame(data).to_csv(
        path,
        index=False,
    )

    return path


def export_excel():

    data = [
        {"Employee": "EMP001", "Risk": "High"},
        {"Employee": "EMP002", "Risk": "Medium"},
        {"Employee": "EMP003", "Risk": "Low"},
    ]

    path = os.path.join(
        REPORT_FOLDER,
        "employee_report.xlsx",
    )

    pd.DataFrame(data).to_excel(
        path,
        index=False,
    )

    return path


def export_pdf():

    path = os.path.join(
        REPORT_FOLDER,
        "employee_report.pdf",
    )

    doc = SimpleDocTemplate(path)

    styles = getSampleStyleSheet()

    story = [
        Paragraph(
            "<b>Employee Attrition Report</b>",
            styles["Title"],
        ),
        Paragraph(
            "Employee EMP001 - High Risk",
            styles["BodyText"],
        ),
        Paragraph(
            "Employee EMP002 - Medium Risk",
            styles["BodyText"],
        ),
        Paragraph(
            "Employee EMP003 - Low Risk",
            styles["BodyText"],
        ),
    ]

    doc.build(story)

    return path