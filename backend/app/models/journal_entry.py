from datetime import date

from sqlalchemy import Date, Float, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class JournalEntry(Base):
    __tablename__ = "journal_entries"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    execution_date: Mapped[date] = mapped_column(Date, nullable=False, index=True)
    work_type_id: Mapped[int] = mapped_column(
        ForeignKey("work_types.id"), nullable=False
    )
    volume: Mapped[float] = mapped_column(Float, nullable=False)
    performer_name: Mapped[str] = mapped_column(String(200), nullable=False)

    work_type: Mapped["WorkType"] = relationship(back_populates="journal_entries")
