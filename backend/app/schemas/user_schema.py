from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


# ==========================
# Register
# ==========================
class UserRegister(BaseModel):
    full_name: str
    email: EmailStr
    phone: Optional[str] = None
    password: str
    role_id: int


# ==========================
# Login
# ==========================
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# ==========================
# User Response
# ==========================
class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    phone: Optional[str] = None
    role_id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


# ==========================
# Token
# ==========================
class Token(BaseModel):
    access_token: str
    token_type: str


# ==========================
# Login Response
# ==========================
class LoginResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse