from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.hrms_integration_schema import (
    HRMSIntegrationCreate,
    HRMSIntegrationResponse,
)

from app.services.hrms_integration_service import (
    get_integrations,
    create_integration,
    test_connection,
    sync_hrms,
    delete_integration,
    update_integration,
)



router = APIRouter(
    prefix="/hrms",
    tags=["HRMS Integration"],
)


# ==========================
# Get All Integrations
# ==========================
@router.get(
    "/",
    response_model=list[HRMSIntegrationResponse],
)
def get_all_integrations(
    db: Session = Depends(get_db),
):
    return get_integrations(db)


# ==========================
# Add Integration
# ==========================
@router.post(
    "/",
    response_model=HRMSIntegrationResponse,
)
def add_integration(
    data: HRMSIntegrationCreate,
    db: Session = Depends(get_db),
):
    return create_integration(db, data)


# ==========================
# Test Connection
# ==========================
@router.post(
    "/test/{integration_id}",
    response_model=HRMSIntegrationResponse,
)
def test_hrms_connection(
    integration_id: int,
    db: Session = Depends(get_db),
):

    result = test_connection(db, integration_id)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Integration not found",
        )

    return result

    # ==========================
# Sync HRMS Data
# ==========================
@router.post(
    "/sync/{integration_id}",
    response_model=HRMSIntegrationResponse,
)
def sync_hrms_data(
    integration_id: int,
    db: Session = Depends(get_db),
):

    result = sync_hrms(db, integration_id)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Integration not found",
        )

    return result


@router.put(
    "/{integration_id}",
    response_model=HRMSIntegrationResponse,
)
def edit_integration(
    integration_id: int,
    data: HRMSIntegrationCreate,
    db: Session = Depends(get_db),
):

    result = update_integration(
        db,
        integration_id,
        data,
    )

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Integration not found",
        )

    return result


@router.delete("/{integration_id}")
def remove_integration(
    integration_id: int,
    db: Session = Depends(get_db),
):

    result = delete_integration(
        db,
        integration_id,
    )

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Integration not found",
        )

    return {
        "message": "Integration deleted successfully"
    }