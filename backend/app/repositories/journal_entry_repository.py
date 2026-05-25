from datetime import date

from sqlalchemy.orm import Session, joinedload

from app.models.journal_entry import JournalEntry
from app.repositories.base import BaseRepository


class JournalEntryRepository(BaseRepository[JournalEntry]):
    def __init__(self, db: Session):
        super().__init__(db)

    def get_all(
        self,
        date_from: date | None = None,
        date_to: date | None = None,
        sort_order: str = "desc",
    ) -> list[JournalEntry]:
        query = self._db.query(JournalEntry).options(joinedload(JournalEntry.work_type))

        if date_from:
            query = query.filter(JournalEntry.execution_date >= date_from)
        if date_to:
            query = query.filter(JournalEntry.execution_date <= date_to)

        if sort_order == "asc":
            query = query.order_by(JournalEntry.execution_date.asc())
        else:
            query = query.order_by(JournalEntry.execution_date.desc())

        return query.all()

    def get_by_id(self, entity_id: int) -> JournalEntry | None:
        return (
            self._db.query(JournalEntry)
            .options(joinedload(JournalEntry.work_type))
            .filter(JournalEntry.id == entity_id)
            .first()
        )

    def create(self, entry: JournalEntry) -> JournalEntry:
        self._db.add(entry)
        self._db.commit()
        self._db.refresh(entry)
        return self.get_by_id(entry.id)  # type: ignore[return-value]

    def update(self, entry: JournalEntry) -> JournalEntry:
        self._db.commit()
        self._db.refresh(entry)
        return self.get_by_id(entry.id)  # type: ignore[return-value]

    def delete(self, entry: JournalEntry) -> None:
        self._db.delete(entry)
        self._db.commit()
