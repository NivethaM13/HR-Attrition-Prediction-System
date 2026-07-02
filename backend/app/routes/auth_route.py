from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.user_schema import (
    UserRegister,
    UserResponse,
    UserLogin,
    LoginResponse
)

from app.services.auth_service import (
    register_user,
    login_user,
    logout_user,
    require_roles
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# =====================================================
# Register
# =====================================================
@router.post("/register", response_model=UserResponse)
def register(
    user: UserRegister,
    db: Session = Depends(get_db)
):

    new_user = register_user(db, user)

    if new_user is None:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    return new_user


# =====================================================
# Login
# =====================================================
@router.post("/login", response_model=LoginResponse)
def login(
    request: Request,
    user: UserLogin,
    db: Session = Depends(get_db)
):

    result = login_user(
        db,
        user,
        request
    )

    if result is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    return result


# =====================================================
# Logout
# =====================================================
@router.post("/logout")
def logout(
    token: str,
    db: Session = Depends(get_db)
):

    result = logout_user(db, token)

    if not result:
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired session"
        )

    return {
        "message": "Logout successful"
    }


# =====================================================
# Admin Dashboard
# =====================================================
@router.get("/admin-dashboard")
def admin_dashboard(
    token: str,
    db: Session = Depends(get_db)
):

    current_user = require_roles(
        db,
        token,
        [1]
    )

    return {
        "message": f"Welcome Admin {current_user.full_name}"
    }


# =====================================================
# HR Dashboard
# =====================================================
@router.get("/hr-dashboard")
def hr_dashboard(
    token: str,
    db: Session = Depends(get_db)
):

    current_user = require_roles(
        db,
        token,
        [1, 2]
    )

    return {
        "message": f"Welcome {current_user.full_name}"
    }