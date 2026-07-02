from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.session_schema import SessionResponse

from app.services.session_service import (
    get_session_history,
    get_active_sessions,
    logout_all_sessions,
    get_last_login
)

router = APIRouter(
    prefix="/sessions",
    tags=["Session Management"]
)


# ==========================
# Session History
# ==========================
@router.get("/history", response_model=list[SessionResponse])
def session_history(
    token: str,
    db: Session = Depends(get_db)
):

    sessions = get_session_history(db, token)

    if sessions is None:
        raise HTTPException(
            status_code=404,
            detail="No sessions found"
        )

    return sessions


# ==========================
# Active Sessions
# ==========================
@router.get("/active", response_model=list[SessionResponse])
def active_sessions(
    token: str,
    db: Session = Depends(get_db)
):

    sessions = get_active_sessions(db, token)

    if sessions is None:
        raise HTTPException(
            status_code=404,
            detail="No active sessions found"
        )

    return sessions


# ==========================
# Logout All Devices
# ==========================
@router.post("/logout-all")
def logout_all(
    token: str,
    db: Session = Depends(get_db)
):

    result = logout_all_sessions(db, token)

    if not result:
        raise HTTPException(
            status_code=400,
            detail="Logout failed"
        )

    return {
        "message": "All sessions logged out successfully"
    }


# ==========================
# Last Login
# ==========================
@router.get("/last-login", response_model=SessionResponse)
def last_login(
    token: str,
    db: Session = Depends(get_db)
):

    session = get_last_login(db, token)

    if session is None:
        raise HTTPException(
            status_code=404,
            detail="No login history found"
        )

    return session