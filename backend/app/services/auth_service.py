from datetime import datetime

from fastapi import HTTPException, Request
from sqlalchemy.orm import Session

from app.models.user_model import User
from app.models.session_model import UserSession
from app.schemas.user_schema import UserRegister, UserLogin

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user_email,
    blacklist_token
)


# =====================================================
# Register User
# =====================================================
def register_user(db: Session, user: UserRegister):

    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        return None

    new_user = User(
        full_name=user.full_name,
        email=user.email,
        phone=user.phone,
        password=hash_password(user.password),
        role_id=user.role_id
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


# =====================================================
# Login User
# =====================================================
def login_user(
    db: Session,
    user: UserLogin,
    request: Request
):

    db_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not db_user:
        return None

    if not verify_password(user.password, db_user.password):
        return None

    # Generate JWT
    access_token = create_access_token(
        data={
            "sub": db_user.email,
            "role_id": db_user.role_id
        }
    )

    # Get Device Information
    device_info = request.headers.get(
        "User-Agent",
        "Unknown Device"
    )

    # Get IP Address
    ip_address = (
        request.client.host
        if request.client
        else "Unknown"
    )

    # Debug
    print("=" * 60)
    print("DEVICE :", device_info)
    print("IP      :", ip_address)
    print("=" * 60)

    # Save Session
    new_session = UserSession(
        user_id=db_user.id,
        session_token=access_token,
        device_info=device_info,
        ip_address=ip_address,
        status="Active"
    )

    db.add(new_session)
    db.commit()

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": db_user
    }


# =====================================================
# Logout User
# =====================================================
def logout_user(db: Session, token: str):

    session = db.query(UserSession).filter(
        UserSession.session_token == token,
        UserSession.status == "Active"
    ).first()

    if not session:
        return False

    session.logout_time = datetime.utcnow()
    session.status = "Logged Out"

    # Blacklist JWT Token
    blacklist_token(token)

    db.commit()

    return True
# =====================================================
# Current User
# =====================================================
def get_current_user(
    db: Session,
    token: str
):

    email = get_current_user_email(token)

    if email is None:
        return None

    return db.query(User).filter(
        User.email == email
    ).first()


# =====================================================
# Role Authorization
# =====================================================
def require_roles(
    db: Session,
    token: str,
    allowed_roles: list
):

    current_user = get_current_user(db, token)

    if current_user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid Token"
        )

    if current_user.role_id not in allowed_roles:
        raise HTTPException(
            status_code=403,
            detail="Access Denied"
        )

    return current_user