from datetime import datetime
from sqlalchemy.orm import Session

from app.models.session_model import UserSession
from app.models.user_model import User
from app.core.security import get_current_user_email


# ==========================
# Session History
# ==========================
def get_session_history(db: Session, token: str):

    email = get_current_user_email(token)

    if email is None:
        return None

    user = db.query(User).filter(
        User.email == email
    ).first()

    if user is None:
        return None

    sessions = (
        db.query(UserSession)
        .filter(UserSession.user_id == user.id)
        .order_by(UserSession.login_time.desc())
        .all()
    )

    return sessions


# ==========================
# Active Sessions
# ==========================
def get_active_sessions(db: Session, token: str):

    email = get_current_user_email(token)

    if email is None:
        return None

    user = db.query(User).filter(
        User.email == email
    ).first()

    if user is None:
        return None

    sessions = (
        db.query(UserSession)
        .filter(
            UserSession.user_id == user.id,
            UserSession.status == "Active"
        )
        .all()
    )

    return sessions


# ==========================
# Logout All Devices
# ==========================
def logout_all_sessions(db: Session, token: str):

    email = get_current_user_email(token)

    if email is None:
        return False

    user = db.query(User).filter(
        User.email == email
    ).first()

    if user is None:
        return False

    sessions = (
        db.query(UserSession)
        .filter(
            UserSession.user_id == user.id,
            UserSession.status == "Active"
        )
        .all()
    )

    for session in sessions:
        session.status = "Logged Out"
        session.logout_time = datetime.utcnow()

    db.commit()

    return True


# ==========================
# Last Login
# ==========================
def get_last_login(db: Session, token: str):

    email = get_current_user_email(token)

    if email is None:
        return None

    user = db.query(User).filter(
        User.email == email
    ).first()

    if user is None:
        return None

    session = (
        db.query(UserSession)
        .filter(UserSession.user_id == user.id)
        .order_by(UserSession.login_time.desc())
        .first()
    )

    return session