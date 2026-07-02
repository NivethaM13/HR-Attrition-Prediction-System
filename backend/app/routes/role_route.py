from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.role_schema import (
    RoleCreate,
    RoleResponse
)

from app.services.role_service import (
    get_all_roles,
    get_role_by_id,
    create_role,
    update_role,
    delete_role
)

router = APIRouter(
    prefix="/roles",
    tags=["Role Management"]
)


# ==========================================
# Get All Roles
# ==========================================
@router.get("/", response_model=list[RoleResponse])
def get_roles(
    db: Session = Depends(get_db)
):
    return get_all_roles(db)


# ==========================================
# Get Role By ID
# ==========================================
@router.get("/{role_id}", response_model=RoleResponse)
def get_role(
    role_id: int,
    db: Session = Depends(get_db)
):

    role = get_role_by_id(db, role_id)

    if role is None:
        raise HTTPException(
            status_code=404,
            detail="Role not found"
        )

    return role


# ==========================================
# Create Role
# ==========================================
@router.post("/", response_model=RoleResponse)
def add_role(
    role: RoleCreate,
    db: Session = Depends(get_db)
):

    new_role = create_role(db, role)

    if new_role is None:
        raise HTTPException(
            status_code=400,
            detail="Role already exists"
        )

    return new_role


# ==========================================
# Update Role
# ==========================================
@router.put("/{role_id}", response_model=RoleResponse)
def edit_role(
    role_id: int,
    role: RoleCreate,
    db: Session = Depends(get_db)
):

    updated_role = update_role(
        db,
        role_id,
        role
    )

    if updated_role is None:
        raise HTTPException(
            status_code=404,
            detail="Role not found"
        )

    return updated_role


# ==========================================
# Delete Role
# ==========================================
@router.delete("/{role_id}")
def remove_role(
    role_id: int,
    db: Session = Depends(get_db)
):

    deleted = delete_role(
        db,
        role_id
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Role not found"
        )

    return {
        "message": "Role deleted successfully"
    }