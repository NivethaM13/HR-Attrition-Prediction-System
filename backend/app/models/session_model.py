from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime

from app.database.database import Base


class UserSession(Base):
    __tablename__ = "user_sessions"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    session_token = Column(String(500), nullable=False)

    login_time = Column(DateTime, default=datetime.utcnow)

    logout_time = Column(DateTime, nullable=True)

    device_info = Column(String(255), nullable=True)

    ip_address = Column(String(50), nullable=True)

    status = Column(String(20), default="Active")

    user = relationship("User")