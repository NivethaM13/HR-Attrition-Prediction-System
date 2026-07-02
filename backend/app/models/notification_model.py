from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(150), nullable=False)

    message = Column(Text, nullable=False)

    alert_type = Column(String(50), nullable=False)

    status = Column(String(20), default="Unread")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )