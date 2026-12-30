from datetime import datetime
from sqlalchemy import JSON, func
from sqlalchemy.orm import Mapped, mapped_column
from app.db.database import Base

class Review(Base):
    __tablename__ = "reviews"

    id: Mapped[int] = mapped_column(primary_key=True)
    code: Mapped[str]
    language: Mapped[str]
    score: Mapped[int]
    summary: Mapped[str]
    complexity: Mapped[str]
    bugs: Mapped[list] = mapped_column(JSON)
    suggestions: Mapped[list] = mapped_column(JSON)
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())